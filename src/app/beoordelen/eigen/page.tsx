
'use client';

import { Suspense } from 'react';
import BeoordelingForm from '../beoordeling-form';
import { Skeleton } from '@/components/ui/skeleton';
import { ExamenType } from '@/lib/types';
import { useSearchParams } from 'next/navigation';

function BeoordelingFormSkeleton() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-5 w-3/4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
                <div className="sticky top-20">
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        </div>
    )
}

function EigenBeoordelingPageContent() {
    const searchParams = useSearchParams();

    const studentId = searchParams.get('studentId') ?? undefined;
    const werkprocesId = searchParams.get('werkprocesId') ?? undefined;
    const examenType = searchParams.get('examenType') as ExamenType | undefined;
    const beoordelingId = searchParams.get('beoordelingId') ?? undefined;

    return (
        <BeoordelingForm
            modeParam='eigen'
            studentIdParam={studentId}
            werkprocesIdParam={werkprocesId}
            examenTypeParam={examenType}
            beoordelingIdParam={beoordelingId}
        />
    );
}

export default function EigenBeoordelenPage() {
    return (
        <Suspense fallback={<BeoordelingFormSkeleton />}>
            <EigenBeoordelingPageContent />
        </Suspense>
    );
}

    