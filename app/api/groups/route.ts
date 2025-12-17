/**
 * Groups API
 * 
 * Manage anonymous groups for private communication.
 * Each group has its own Merkle tree of members.
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  createGroup, 
  getGroup, 
  getAllGroups,
  registerCommitment,
  getGroupMemberCount 
} from '@/lib/store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { groupId, commitment } = body;

    if (!groupId || !commitment) {
      return NextResponse.json(
        { error: 'Missing groupId or commitment' },
        { status: 400 }
      );
    }

    // Create or get the group
    const group = createGroup(groupId);

    // Register the commitment to this group
    registerCommitment(commitment, groupId);

    return NextResponse.json({
      success: true,
      groupId: group.groupId,
      memberCount: getGroupMemberCount(groupId),
      merkleRoot: group.merkleRoot,
    });
  } catch (error) {
    console.error('Create group error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const groupId = searchParams.get('groupId');

    if (groupId) {
      const group = getGroup(groupId);
      if (!group) {
        return NextResponse.json(
          { error: 'Group not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        group: {
          groupId: group.groupId,
          memberCount: group.members.length,
          merkleRoot: group.merkleRoot,
        },
      });
    }

    // Return all groups (public info only)
    const groups = getAllGroups().map(g => ({
      groupId: g.groupId,
      memberCount: g.members.length,
    }));

    return NextResponse.json({
      success: true,
      groups,
    });
  } catch (error) {
    console.error('Get groups error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

