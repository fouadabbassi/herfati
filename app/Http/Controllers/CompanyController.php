<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\FreeJob;
use Illuminate\Http\Request;
use App\Http\Requests\StoreCompanyRequest;
use Illuminate\Support\Facades\Storage;

class CompanyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Company::query();

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('industry', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $companies = $query->orderBy('created_at', 'desc')->paginate(15);

        return response()->json($companies);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //return view('companies.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreCompanyRequest $request)
    {
        $validated = $request->validated();

        // المستخدم الحالي هو المالك
        $validated['user_id'] = auth()->id();
        
        if ($request->hasFile('company_image')) {
            $validated['company_image'] = $request->file('company_image')->store('company_images', 'public');
        }

        $company = Company::create($validated);

        return response()->json($company, 201);
        // return redirect()->route('companies.index')->with('success', 'Company created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Company $company)
    {
        return response()->json($company->load('user'));
        //return view('companies.show', compact('company'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Company $company)
    {
        //return view('companies.edit', compact('company'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreCompanyRequest $request, Company $company)
    {
        // المالك فقط يمكنه تعديل الشركة
        if ($company->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بتعديل هذه الشركة'], 403);
        }

        $validated = $request->validated();

        if ($request->hasFile('company_image')) {
            if ($company->company_image) {
                Storage::disk('public')->delete($company->company_image);
            }
            $validated['company_image'] = $request->file('company_image')->store('company_images', 'public');
        }

        $company->update($validated);

        return response()->json($company);
        //return redirect()->route('companies.index')->with('success', 'Company updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Company $company)
    {
        // المالك فقط يمكنه حذف الشركة
        if ($company->user_id !== auth()->id()) {
            return response()->json(['message' => 'غير مصرح لك بحذف هذه الشركة'], 403);
        }

        if ($company->company_image) {
            Storage::disk('public')->delete($company->company_image);
        }

        $company->delete();

        return response()->json(null, 204);
        //return redirect()->route('companies.index')->with('success', 'Company deleted successfully.');
    }

    /**
     * عرض وظائف الشركة.
     */
    public function companyJobs(Company $company)
    {
        $jobs = FreeJob::where('user_id', $company->user_id)->orderBy('created_at', 'desc')->get();

        return response()->json($jobs);
    }
}
