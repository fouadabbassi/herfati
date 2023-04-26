/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    getGroupById,
    getGroupMembers,
    getGroupRatings,
    acceptInviteAction,
    inviteMemberAction,
} from "../redux/groupSlice";
import PageHeader from "../Compenents/PageHeader";
import Button from "../Compenents/button";

const TeamShow = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const group = useSelector((state) => state.group.currentGroup);
    const members = useSelector((state) => state.group.groupMembers);
    const loading = useSelector((state) => state.group.loading);
    const membersLoading = useSelector((state) => state.group.membersLoading);
    const inviteLoading = useSelector((state) => state.group.inviteLoading);
    const averageRating = useSelector((state) => state.group.averageRating);
    const error = useSelector((state) => state.group.error);
    const successMessage = useSelector((state) => state.group.successMessage);
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const user = useSelector((state) => state.auth.user);

    const [inviteUserId, setInviteUserId] = useState("");

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/login");
            return;
        }
        if (id) {
            dispatch(getGroupById(id));
            dispatch(getGroupMembers(id));
            dispatch(getGroupRatings(id));
        }
    }, [id, dispatch, isLoggedIn]);

    // Is the logged-in user a member already?
    const currentUserId = user?.id;
    const isMember = Array.isArray(members) && members.some(
        (m) => m.user_id === currentUserId || m.user?.id === currentUserId
    );

    const handleJoinGroup = () => {
        if (id) {
            // POST /groups/{id}/accept — backend join endpoint
            dispatch(acceptInviteAction(id)).then(() => {
                dispatch(getGroupMembers(id));
            });
        }
    };

    const handleInviteMember = (e) => {
        e.preventDefault();
        if (id && inviteUserId.trim()) {
            dispatch(
                inviteMemberAction({
                    groupId: id,
                    user_id: Number(inviteUserId),
                })
            ).then(() => setInviteUserId(""));
        }
    };

    return (
        <div className="w-full bg-white overflow-hidden text-left text-lg text-text-muted font-inter">
            <PageHeader title="Team" crumb={group?.name || "Team"} />

            {(error || successMessage) && (
                <div className="mx-[4%] md:mx-[12%] mt-6">
                    {successMessage && (
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
                            {successMessage}
                        </div>
                    )}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                            {error}
                        </div>
                    )}
                </div>
            )}

            {loading && (
                <div className="flex items-center justify-center py-20">
                    <div className="text-xl text-[#0a65cc]">Loading...</div>
                </div>
            )}

            {!loading && group && (
                <div className="my-12 mx-[4%] md:mx-[12%] min-h-[400px]">
                    {/* Group details card */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-[1px_3px_12px_rgba(0,0,0,0.75)] p-8 mb-6">
                        <div className="flex flex-row justify-between items-start gap-5 flex-wrap">
                            <div className="flex-1 min-w-[250px]">
                                <h1 className="text-2xl md:text-3xl font-semibold text-text m-0 mb-3">
                                    {group.name}
                                </h1>

                                {group.image && (
                                    <img
                                        src={group.image}
                                        alt={group.name}
                                        className="w-full max-w-[360px] h-48 object-cover rounded-md mb-4"
                                    />
                                )}

                                {group.location && (
                                    <div className="flex items-center gap-1 text-sm text-text-muted mt-1">
                                        <span>📍 {group.location}</span>
                                    </div>
                                )}

                                {group.creator?.name && (
                                    <div className="flex items-center gap-1 text-sm text-text-muted mt-2">
                                        <span className="font-medium text-text">Created by:</span>
                                        <span>{group.creator.name}</span>
                                    </div>
                                )}

                                {averageRating != null && (
                                    <div className="flex items-center gap-1 text-sm text-text-muted mt-2">
                                        <span className="font-medium text-text">Average rating:</span>
                                        <span className="text-[#0a65cc] font-semibold">
                                            ★ {Number(averageRating).toFixed(1)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Join / member buttons */}
                            <div className="flex flex-col gap-3 items-stretch">
                                <Button
                                    text={isMember ? "✓ You're a member" : "Join Group"}
                                    onClick={handleJoinGroup}
                                    disabled={isMember}
                                />
                            </div>
                        </div>

                        {group.description && (
                            <div className="mt-6">
                                <h2 className="text-xl font-semibold text-text mb-3">
                                    About this Group
                                </h2>
                                <p className="text-base leading-7 text-text-muted whitespace-pre-wrap">
                                    {group.description}
                                </p>
                            </div>
                        )}

                        {/* Invite by user id */}
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <h2 className="text-lg font-semibold text-text mb-3">Invite Member</h2>
                            <form onSubmit={handleInviteMember} className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                                <input
                                    type="number"
                                    value={inviteUserId}
                                    onChange={(e) => setInviteUserId(e.target.value)}
                                    placeholder="Enter user ID"
                                    className="flex-1 max-w-xs h-10 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:border-[#0a65cc]"
                                />
                                <Button
                                    text={inviteLoading ? "Inviting..." : "Invite"}
                                    disabled={inviteLoading}
                                />
                            </form>
                        </div>

                        {/* Members list */}
                        <div className="mt-8">
                            <h2 className="text-xl font-semibold text-text mb-3">
                                Members ({members?.length || 0})
                            </h2>

                            {membersLoading ? (
                                <div className="text-lg text-[#0a65cc]">Loading members...</div>
                            ) : (
                                <div className="flex flex-row flex-wrap gap-3">
                                    {(members || []).map((member) => (
                                        <div
                                            key={member.id ?? member.user_id}
                                            className="flex flex-row items-center gap-2 px-4 py-2 bg-[#f6fbfc] rounded-lg border border-gray-200"
                                        >
                                            {member.user?.profile_image ? (
                                                <img
                                                    src={member.user.profile_image}
                                                    alt={member.user.name}
                                                    className="w-9 h-9 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-9 h-9 rounded-full bg-[rgba(3,125,194,0.1)] flex items-center justify-center text-base text-[#0a65cc]">
                                                    {member.user?.name?.[0]?.toUpperCase() || "U"}
                                                </div>
                                            )}
                                            <span className="text-sm text-text font-medium">
                                                {member.user?.name || `User #${member.user_id}`}
                                            </span>
                                        </div>
                                    ))}
                                    {(!members || members.length === 0) && (
                                        <div className="text-sm text-text-muted">
                                            No members yet. Be the first to join!
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Back to list */}
                    <div className="text-center mt-6">
                        <Link
                            to="/teams"
                            className="text-[#0a65cc] no-underline text-sm font-medium"
                        >
                            ← Back to Teams List
                        </Link>
                    </div>
                </div>
            )}

            {!loading && !group && (
                <div className="text-center py-20">
                    <div className="text-xl text-text-muted">Group not found</div>
                    <Link to="/teams" className="text-[#0a65cc] no-underline">
                        Back to teams
                    </Link>
                </div>
            )}
        </div>
    );
};

export default TeamShow;
