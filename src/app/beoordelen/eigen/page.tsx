import { Suspense } from 'react';
import BeoordelingForm from '../beoordeling-form';
import { Skeleton } from '@/components/ui/skeleton';
import { ExamenType } from '@/lib/types';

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

// Next.js 15+ requires params and searchParams to be Promises
type SearchParamsType = { [key: string]: string | string[] | undefined };

interface PageProps {
    params: Promise<Record<string, never>>;
    searchParams: Promise<SearchParamsType>;
}

// Component must be async to await the Promise props
export default async function EigenBeoordelenPage({ searchParams }: PageProps) {
    // Await the searchParams Promise
    const resolvedSearchParams = await searchParams;

    // Extract search params safely
    const studentId =
        typeof resolvedSearchParams.studentId === 'string'
            ? resolvedSearchParams.studentId
            : undefined;
    const werkprocesId =
        typeof resolvedSearchParams.werkprocesId === 'string'
            ? resolvedSearchParams.werkprocesId
            : undefined;
    const examenType =
        typeof resolvedSearchParams.examenType === 'string'
            ? (resolvedSearchParams.examenType as ExamenType)
            : undefined;
    const beoordelingId =
        typeof resolvedSearchParams.beoordelingId === 'string'
            ? resolvedSearchParams.beoordelingId
            : undefined;

    return (
        <Suspense fallback={<BeoordelingFormSkeleton />}>
            <BeoordelingForm
                modeParam='eigen'
                studentIdParam={studentId}
                werkprocesIdParam={werkprocesId}
                examenTypeParam={examenType}
                beoordelingIdParam={beoordelingId}
            />
        </Suspense>
    );
}