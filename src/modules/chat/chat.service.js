import prisma from '../../config/prisma.js';
import { emitToConversation, emitToUser, getOnlineUsersList } from '../../realtime/socket.js';
import { NotificationService } from '../notification/notification.service.js';
import NotificationEngine from '../../services/notificationEngine.js';
import { sendChatMessageEmail } from '../../utils/emailService.js';

export class ChatService {
  /**
   * Get or create a 1-to-1 direct conversation between two users
   */
  static async getOrCreateDirectConversation(currentUserId, targetUserId) {
    if (currentUserId === targetUserId) {
      throw new Error('Cannot start conversation with yourself');
    }

    const targetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true, firstName: true, lastName: true, role: true, avatarUrl: true }
    });
    if (!targetUser) {
      throw new Error('Target user not found');
    }

    // Find if a DIRECT conversation already exists between both users
    const existing = await prisma.conversation.findFirst({
      where: {
        type: 'DIRECT',
        AND: [
          { members: { some: { userId: currentUserId } } },
          { members: { some: { userId: targetUserId } } }
        ]
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true,
                employee: {
                  select: {
                    employeeCode: true,
                    department: { select: { name: true } },
                    designation: { select: { title: true } }
                  }
                }
              }
            }
          }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: {
            sender: { select: { id: true, firstName: true, lastName: true } },
            attachments: true
          }
        }
      }
    });

    if (existing) {
      return existing;
    }

    // Create new direct conversation
    const newConv = await prisma.conversation.create({
      data: {
        type: 'DIRECT',
        createdById: currentUserId,
        members: {
          create: [
            { userId: currentUserId, role: 'OWNER' },
            { userId: targetUserId, role: 'MEMBER' }
          ]
        }
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true,
                employee: {
                  select: {
                    employeeCode: true,
                    department: { select: { name: true } },
                    designation: { select: { title: true } }
                  }
                }
              }
            }
          }
        },
        messages: {
          take: 0
        }
      }
    });

    // Notify target user via socket of new conversation
    emitToUser(targetUserId, 'conversation:new', newConv);

    return newConv;
  }

  /**
   * Create a group conversation
   */
  static async createGroupConversation(currentUserId, { name, description, avatarUrl, memberUserIds = [] }) {
    if (!name || name.trim().length === 0) {
      throw new Error('Group name is required');
    }

    const uniqueMemberIds = Array.from(new Set([currentUserId, ...memberUserIds]));

    const group = await prisma.conversation.create({
      data: {
        type: 'GROUP',
        name: name.trim(),
        description: description ? description.trim() : null,
        avatarUrl: avatarUrl || null,
        createdById: currentUserId,
        members: {
          create: uniqueMemberIds.map((uid) => ({
            userId: uid,
            role: uid === currentUserId ? 'OWNER' : 'MEMBER'
          }))
        }
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true,
                employee: {
                  select: {
                    department: { select: { name: true } },
                    designation: { select: { title: true } }
                  }
                }
              }
            }
          }
        },
        messages: { take: 0 }
      }
    });

    // Notify all members
    for (const uid of uniqueMemberIds) {
      emitToUser(uid, 'conversation:new', group);
    }

    return group;
  }

  /**
   * List conversations of the current user
   */
  static async listUserConversations(userId, { search = '', filter = 'all' } = {}) {
    const memberWhere = {
      userId
    };

    if (filter === 'pinned') {
      memberWhere.isPinned = true;
    }

    const conversations = await prisma.conversation.findMany({
      where: {
        members: {
          some: memberWhere
        },
        ...(search
          ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                {
                  members: {
                    some: {
                      user: {
                        OR: [
                          { firstName: { contains: search, mode: 'insensitive' } },
                          { lastName: { contains: search, mode: 'insensitive' } },
                          { email: { contains: search, mode: 'insensitive' } }
                        ]
                      }
                    }
                  }
                }
              ]
            }
          : {})
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true,
                employee: {
                  select: {
                    employeeCode: true,
                    department: { select: { name: true } },
                    designation: { select: { title: true } }
                  }
                }
              }
            }
          }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: {
            sender: { select: { id: true, firstName: true, lastName: true } },
            attachments: true
          }
        },
        _count: {
          select: {
            messages: true
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    // Calculate unread count for current user
    const results = await Promise.all(
      conversations.map(async (conv) => {
        const myMembership = conv.members.find((m) => m.userId === userId);
        const lastRead = myMembership?.lastReadAt || new Date(0);

        const unreadCount = await prisma.chatMessage.count({
          where: {
            conversationId: conv.id,
            senderId: { not: userId },
            createdAt: { gt: lastRead }
          }
        });

        return {
          ...conv,
          myMembership,
          unreadCount
        };
      })
    );

    if (filter === 'unread') {
      return results.filter((c) => c.unreadCount > 0);
    }
    if (filter === 'direct') {
      return results.filter((c) => c.type === 'DIRECT');
    }
    if (filter === 'group') {
      return results.filter((c) => c.type === 'GROUP');
    }

    return results;
  }

  /**
   * Get single conversation details with authorized check
   */
  static async getConversationDetails(conversationId, userId) {
    const conv = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true,
                employee: {
                  select: {
                    employeeCode: true,
                    department: { select: { name: true } },
                    designation: { select: { title: true } }
                  }
                }
              }
            }
          }
        },
        pinnedItems: {
          include: {
            message: {
              include: {
                sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
                attachments: true
              }
            },
            pinnedBy: { select: { id: true, firstName: true, lastName: true } }
          }
        }
      }
    });

    if (!conv) {
      throw new Error('Conversation not found');
    }

    const isMember = conv.members.some((m) => m.userId === userId);
    if (!isMember) {
      throw new Error('Access denied: You are not a member of this conversation');
    }

    return conv;
  }

  /**
   * Get messages of a conversation with cursor/page pagination
   */
  static async getConversationMessages(conversationId, userId, { cursor, limit = 50 }) {
    const isMember = await prisma.conversationMember.findUnique({
      where: { conversationId_userId: { conversationId, userId } }
    });
    if (!isMember) {
      throw new Error('Access denied');
    }

    const take = Math.min(parseInt(limit) || 50, 100);

    const messages = await prisma.chatMessage.findMany({
      where: {
        conversationId,
        deletedAt: null
      },
      take: take,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      orderBy: { createdAt: 'desc' },
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            avatarUrl: true
          }
        },
        attachments: true,
        reactions: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true } }
          }
        },
        readReceipts: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true } }
          }
        },
        replyTo: {
          include: {
            sender: { select: { id: true, firstName: true, lastName: true } }
          }
        }
      }
    });

    return messages.reverse();
  }

  /**
   * Send a new message
   */
  static async sendMessage(userId, { conversationId, content, messageType = 'TEXT', replyToId = null, attachments = [] }) {
    const membership = await prisma.conversationMember.findUnique({
      where: { conversationId_userId: { conversationId, userId } },
      include: { conversation: true }
    });

    if (!membership) {
      throw new Error('Access denied: You are not a member of this conversation');
    }

    // Persist message
    const message = await prisma.chatMessage.create({
      data: {
        conversationId,
        senderId: userId,
        messageType,
        content: content ? content.trim() : null,
        replyToId: replyToId || null,
        attachments: {
          create: attachments.map((att) => ({
            fileName: att.fileName,
            fileSize: att.fileSize,
            mimeType: att.mimeType,
            storagePath: att.storagePath,
            duration: att.duration || null
          }))
        }
      },
      include: {
        sender: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            avatarUrl: true
          }
        },
        attachments: true,
        reactions: true,
        readReceipts: true,
        replyTo: {
          include: {
            sender: { select: { id: true, firstName: true, lastName: true } }
          }
        }
      }
    });

    // Update conversation updatedAt
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() }
    });

    // Update sender's lastReadAt
    await prisma.conversationMember.update({
      where: { conversationId_userId: { conversationId, userId } },
      data: { lastReadAt: new Date() }
    });

    // Broadcast message via WebSockets to conversation room
    emitToConversation(conversationId, 'message:new', message);

    // Get other members to update conversation previews & notify
    const otherMembers = await prisma.conversationMember.findMany({
      where: {
        conversationId,
        userId: { not: userId }
      },
      include: {
        user: true
      }
    });

    for (const m of otherMembers) {
      emitToUser(m.userId, 'message:new', message);
      emitToUser(m.userId, 'conversation:update', {
        conversationId,
        lastMessage: message
      });

      // If user is not muted, trigger in-app & email notification
      if (!m.isMuted) {
        const senderName = `${message.sender.firstName} ${message.sender.lastName}`;
        let displayContent = content;
        if (displayContent && displayContent.startsWith('[POLL]')) {
          try {
            const p = JSON.parse(displayContent.slice(6));
            displayContent = `Poll: ${p.question || 'New Poll'}`;
          } catch {
            displayContent = 'Poll';
          }
        }
        const title = membership.conversation.type === 'GROUP'
          ? `${senderName} in ${membership.conversation.name}`
          : `New message from ${senderName}`;
        
        // Detect @mentions (e.g. @Saritha or @username)
        const isMentioned = content && (
          content.toLowerCase().includes(`@${m.user.firstName.toLowerCase()}`) ||
          content.toLowerCase().includes(`@${m.user.lastName.toLowerCase()}`)
        );

        if (isMentioned) {
          NotificationEngine.trigger({
            eventKey: 'chat.mentioned',
            recipientEmail: m.user.email,
            recipientName: `${m.user.firstName} ${m.user.lastName}`,
            userId: m.userId,
            variables: {
              recipient_name: `${m.user.firstName} ${m.user.lastName}`,
              sender_name: senderName,
              channel_name: membership.conversation.type === 'GROUP' ? membership.conversation.name : 'Direct Message',
              message_snippet: content ? content.slice(0, 100) : 'Mentioned in chat',
              action_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/${m.user.role?.toLowerCase()?.replace('_', '-') || 'employee'}/chat`
            },
            inAppTitle: `@Mention in Chat by ${senderName}`,
            inAppMessage: `"${content ? content.slice(0, 80) : ''}"`,
            category: 'CHAT',
            triggerSource: 'Freelance Tech Chat'
          }).catch(() => {});
        } else {
          sendChatMessageEmail({
            to: m.user.email,
            recipientName: `${m.user.firstName} ${m.user.lastName}`,
            senderName,
            conversationName: membership.conversation.type === 'GROUP' ? membership.conversation.name : null,
            preview: displayContent ? displayContent.slice(0, 120) : 'Sent an attachment',
            actionUrl: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/freelance-tech/${m.user.role?.toLowerCase()?.replace('_', '-') || 'employee'}/chat`
          }).catch(() => {});
          NotificationService.notifyUser({
            userId: m.userId,
            title,
            message: displayContent ? (displayContent.length > 80 ? displayContent.slice(0, 80) + '...' : displayContent) : `Sent an attachment`,
            type: 'INFO',
            linkUrl: `/chat`
          }).catch(() => {});
        }
      }
    }

    return message;
  }

  /**
   * Mark messages in a conversation as read
   */
  static async markConversationAsRead(conversationId, userId) {
    await prisma.conversationMember.updateMany({
      where: { conversationId, userId },
      data: { lastReadAt: new Date() }
    });

    emitToConversation(conversationId, 'message:read', {
      conversationId,
      userId,
      readAt: new Date()
    });

    return { success: true };
  }

  /**
   * React to message with emoji
   */
  static async toggleReaction(messageId, userId, emoji) {
    const existing = await prisma.messageReaction.findUnique({
      where: {
        messageId_userId_emoji: { messageId, userId, emoji }
      }
    });

    let action = 'added';
    if (existing) {
      await prisma.messageReaction.delete({
        where: { id: existing.id }
      });
      action = 'removed';
    } else {
      await prisma.messageReaction.create({
        data: { messageId, userId, emoji }
      });
    }

    const message = await prisma.chatMessage.findUnique({
      where: { id: messageId },
      select: { conversationId: true }
    });

    if (message) {
      emitToConversation(message.conversationId, 'message:reaction', {
        messageId,
        userId,
        emoji,
        action
      });
    }

    return { action, emoji };
  }

  /**
   * Pin / Unpin message
   */
  static async togglePinMessage(conversationId, messageId, userId) {
    const existing = await prisma.pinnedMessage.findUnique({
      where: {
        conversationId_messageId: { conversationId, messageId }
      }
    });

    if (existing) {
      await prisma.pinnedMessage.delete({ where: { id: existing.id } });
      emitToConversation(conversationId, 'message:unpinned', { conversationId, messageId });
      return { isPinned: false };
    } else {
      await prisma.pinnedMessage.create({
        data: { conversationId, messageId, pinnedById: userId }
      });
      emitToConversation(conversationId, 'message:pinned', { conversationId, messageId });
      return { isPinned: true };
    }
  }

  /**
   * Edit message
   */
  static async editMessage(messageId, userId, newContent) {
    const msg = await prisma.chatMessage.findUnique({ where: { id: messageId } });
    if (!msg || msg.senderId !== userId) {
      throw new Error('Not allowed to edit this message');
    }

    const updated = await prisma.chatMessage.update({
      where: { id: messageId },
      data: {
        content: newContent.trim(),
        isEdited: true
      },
      include: {
        sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        attachments: true,
        reactions: true
      }
    });

    emitToConversation(msg.conversationId, 'message:edited', updated);
    return updated;
  }

  /**
   * Delete message (soft delete)
   */
  static async deleteMessage(messageId, userId) {
    const msg = await prisma.chatMessage.findUnique({ where: { id: messageId } });
    if (!msg || msg.senderId !== userId) {
      throw new Error('Not allowed to delete this message');
    }

    await prisma.chatMessage.update({
      where: { id: messageId },
      data: { deletedAt: new Date() }
    });

    emitToConversation(msg.conversationId, 'message:deleted', { messageId, conversationId: msg.conversationId });
    return { success: true };
  }

  /**
   * Update conversation (group name, description, avatar)
   */
  static async updateConversation(conversationId, userId, { name, description, avatarUrl }) {
    const conv = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        members: true
      }
    });

    if (!conv) {
      throw new Error('Conversation not found');
    }

    const membership = conv.members.find((m) => m.userId === userId);
    if (!membership) {
      throw new Error('You are not a member of this conversation');
    }

    // For groups, verify admin/owner or creator
    if (conv.type === 'GROUP' && membership.role !== 'OWNER' && membership.role !== 'ADMIN' && conv.createdById !== userId) {
      throw new Error('Only group owners or admins can edit this group');
    }

    const updated = await prisma.conversation.update({
      where: { id: conversationId },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(description !== undefined && { description: description?.trim() || null }),
        ...(avatarUrl !== undefined && { avatarUrl: avatarUrl || null })
      },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                role: true,
                avatarUrl: true
              }
            }
          }
        }
      }
    });

    emitToConversation(conversationId, 'conversation:updated', updated);
    for (const m of conv.members) {
      emitToUser(m.userId, 'conversation:update', updated);
    }

    return updated;
  }

  /**
   * Delete conversation (Direct chat or Group chat)
   */
  static async deleteConversation(conversationId, userId) {
    const conv = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        members: true
      }
    });

    if (!conv) {
      throw new Error('Conversation not found');
    }

    const membership = conv.members.find((m) => m.userId === userId);
    if (!membership) {
      throw new Error('You are not a member of this conversation');
    }

    // For group chats, owner or creator can delete, or CEO
    if (conv.type === 'GROUP') {
      const userRecord = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });
      const isSuper = userRecord?.role === 'CEO' || userRecord?.role === 'ADMIN';
      if (membership.role !== 'OWNER' && conv.createdById !== userId && !isSuper) {
        throw new Error('Only the group creator, owner or CEO can delete this group');
      }
    }

    const memberUserIds = conv.members.map((m) => m.userId);

    // Delete conversation from database (cascades members, messages, attachments, etc.)
    await prisma.conversation.delete({
      where: { id: conversationId }
    });

    // Notify all members via socket
    for (const uid of memberUserIds) {
      emitToUser(uid, 'conversation:deleted', { conversationId });
    }

    return { success: true, conversationId };
  }

  /**
   * Clear all messages in a conversation
   */
  static async clearConversationMessages(conversationId, userId) {
    const membership = await prisma.conversationMember.findUnique({
      where: { conversationId_userId: { conversationId, userId } }
    });

    if (!membership) {
      throw new Error('You are not a member of this conversation');
    }

    await prisma.chatMessage.deleteMany({
      where: { conversationId }
    });

    emitToConversation(conversationId, 'conversation:cleared', { conversationId });
    return { success: true, conversationId };
  }

  /**
   * Search potential chat contacts across the organization
   */
  static async searchContacts(currentUserId, query = '') {
    const users = await prisma.user.findMany({
      where: {
        id: { not: currentUserId },
        status: 'ACTIVE',
        ...(query
          ? {
              OR: [
                { firstName: { contains: query, mode: 'insensitive' } },
                { lastName: { contains: query, mode: 'insensitive' } },
                { email: { contains: query, mode: 'insensitive' } },
                {
                  employee: {
                    OR: [
                      { employeeCode: { contains: query, mode: 'insensitive' } },
                      { department: { name: { contains: query, mode: 'insensitive' } } },
                      { designation: { title: { contains: query, mode: 'insensitive' } } }
                    ]
                  }
                }
              ]
            }
          : {})
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        avatarUrl: true,
        employee: {
          select: {
            id: true,
            employeeCode: true,
            department: { select: { id: true, name: true } },
            designation: { select: { id: true, title: true } }
          }
        }
      },
      take: 20
    });

    const onlineUsers = new Set(getOnlineUsersList());

    // Check today's active check-in status for returned employees
    const now = new Date();
    const todayUtc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const empIds = users.map((u) => u.employee?.id).filter(Boolean);
    const activeAttendances = empIds.length > 0
      ? await prisma.attendance.findMany({
          where: {
            employeeId: { in: empIds },
            date: todayUtc,
            checkIn: { not: null },
            checkOut: null
          },
          select: { employeeId: true }
        })
      : [];
    const checkedInSet = new Set(activeAttendances.map((a) => a.employeeId));

    return users.map((u) => ({
      ...u,
      isOnline: onlineUsers.has(u.id),
      isCheckedIn: u.employee?.id ? checkedInSet.has(u.employee.id) : false
    }));
  }

  /**
   * Get shared media & documents for a conversation
   */
  static async getSharedMedia(conversationId, userId) {
    const isMember = await prisma.conversationMember.findUnique({
      where: { conversationId_userId: { conversationId, userId } }
    });
    if (!isMember) {
      throw new Error('Access denied');
    }

    const attachments = await prisma.chatAttachment.findMany({
      where: {
        message: {
          conversationId,
          deletedAt: null
        }
      },
      orderBy: { createdAt: 'desc' },
      include: {
        message: {
          select: {
            id: true,
            createdAt: true,
            sender: { select: { id: true, firstName: true, lastName: true } }
          }
        }
      }
    });

    return {
      media: attachments.filter((a) => a.mimeType.startsWith('image/') || a.mimeType.startsWith('video/')),
      documents: attachments.filter((a) => !a.mimeType.startsWith('image/') && !a.mimeType.startsWith('video/') && !a.mimeType.startsWith('audio/')),
      audio: attachments.filter((a) => a.mimeType.startsWith('audio/'))
    };
  }
}
