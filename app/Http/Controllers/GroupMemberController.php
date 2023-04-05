<?php

namespace App\Http\Controllers;

use App\Models\GroupMember;
use Illuminate\Http\Request;
use App\Http\Requests\StoreGroupMemberRequest;

class GroupMemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // عرض أعضاء مجموعة محددة فقط (ليست كل العضويات)
        if ($request->has('group_id')) {
            return $this->getGroupMembersByGroupId($request->group_id);
        }

        $groupMembers = GroupMember::where('user_id', auth()->id())->get();
        return response()->json($groupMembers);
        //return view('group_members.index', compact('groupMembers'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //return view('group_members.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreGroupMemberRequest $request)
    {
        $validated = $request->validated();
        // العضو الحالي ينضم بنفسه
        $validated['user_id'] = auth()->id();
        // منع التكرار
        $exists = GroupMember::where('group_id', $validated['group_id'])
            ->where('user_id', $validated['user_id'])
            ->exists();
        if ($exists) {
            return response()->json(['message' => 'أنت بالفعل عضو في هذه المجموعة'], 409);
        }
        $groupMember = GroupMember::create($validated);
        return response()->json($groupMember, 201);
        //return redirect()->route('group_members.index')->with('success', 'Group Member created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(GroupMember $groupMember)
    {
        return response()->json($groupMember);
        //return view('group_members.show', compact('groupMember'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(GroupMember $groupMember)
    {
        //return view('group_members.edit', compact('groupMember'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreGroupMemberRequest $request, GroupMember $groupMember)
    {
        $validated = $request->validated();
        $groupMember->update($validated);
        return response()->json($groupMember);
        //return redirect()->route('group_members.index')->with('success', 'Group Member updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(GroupMember $groupMember)
    {
        $groupMember->delete();
        return response()->json(null, 204);
        //return redirect()->route('group_members.index')->with('success', 'Group Member deleted successfully.');
    }

    public function getGroupMembersByGroupId($groupId)
    {
        $groupMembers = GroupMember::where('group_id', $groupId)->get();
        return response()->json($groupMembers);
    }
}
