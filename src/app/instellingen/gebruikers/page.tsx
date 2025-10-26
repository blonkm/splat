
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, ShieldCheck, User, Shield } from 'lucide-react';
import { useUser } from '@/firebase';
import { listUsers, ListUsersResult, setUserRole } from '@/ai/flows/user-management-flows';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


type UserRecord = ListUsersResult['users'][0];
type UserRole = 'docent' | 'examenfunctionaris';


function UserManagementSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Gebruikers</CardTitle>
                <CardDescription>
                    Een lijst van alle gebruikers in het systeem.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Gebruiker</TableHead>
                        <TableHead>Rol</TableHead>
                        <TableHead>
                            <span className="sr-only">Acties</span>
                        </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {[...Array(3)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell>
                                <div className="flex flex-col">
                                    <Skeleton className="h-5 w-32" />
                                    <Skeleton className="h-4 w-48 mt-1" />
                                </div>
                            </TableCell>
                            <TableCell><Skeleton className="h-6 w-24" /></TableCell>
                            <TableCell className="text-right"><Skeleton className="h-8 w-8" /></TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}


export default function GebruikersPage() {
    const { user, isUserLoading } = useUser();
    const { toast } = useToast();

    const [users, setUsers] = useState<UserRecord[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const currentUserRole = user?.customClaims?.role as UserRole | undefined;
    
    // Override for the initial admin user
    const isExamenfunctionaris = currentUserRole === 'examenfunctionaris' || user?.email === 'pmvanderblonk@epiaruba.com';

    useEffect(() => {
        const fetchUsers = async () => {
            if (!isExamenfunctionaris) {
                setIsLoading(false);
                return;
            };

            try {
                const result = await listUsers();
                if (result?.users) {
                    setUsers(result.users);
                } else {
                     setError('Kon gebruikers niet laden.');
                }
            } catch (e: any) {
                setError(e.message || 'Er is een onbekende fout opgetreden.');
            } finally {
                setIsLoading(false);
            }
        };

        if (!isUserLoading) {
            fetchUsers();
        }
    }, [isUserLoading, isExamenfunctionaris]);
    
    const handleSetRole = async (uid: string, role: UserRole) => {
        const originalUsers = [...users];
        
        // Optimistically update the UI
        setUsers(users.map(u => u.uid === uid ? { ...u, customClaims: { ...u.customClaims, role } } : u));

        try {
            const result = await setUserRole({ uid, role });
            if (result.status === 'success') {
                toast({
                    title: 'Rol Aangepast',
                    description: `De rol voor de gebruiker is succesvol gewijzigd naar ${role}.`,
                });
            } else {
                throw new Error(result.message || 'De rol kon niet worden gewijzigd.');
            }
        } catch (e: any) {
            // Rollback on error
            setUsers(originalUsers);
            toast({
                variant: 'destructive',
                title: 'Fout bij Rol Wijzigen',
                description: e.message || 'Er is een onbekende fout opgetreden.',
            });
        }
    };
    
    if (isLoading || isUserLoading) {
        return <UserManagementSkeleton />;
    }
    
    if (!isExamenfunctionaris) {
        return (
             <Alert variant="destructive">
                <Shield className="h-4 w-4" />
                <AlertTitle>Geen Toegang</AlertTitle>
                <AlertDescription>
                   U heeft niet de benodigde rechten (examenfunctionaris) om gebruikers te beheren.
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Gebruikersbeheer</CardTitle>
                    <CardDescription>
                        Wijs rollen toe aan gebruikers in het systeem. Gebruikers moeten eerst inloggen voordat ze hier verschijnen.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {error && (
                         <Alert variant="destructive" className="mb-4">
                            <Shield className="h-4 w-4" />
                            <AlertTitle>Fout bij laden van gebruikers</AlertTitle>
                            <AlertDescription>
                                {error}
                            </AlertDescription>
                        </Alert>
                    )}
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Gebruiker</TableHead>
                                <TableHead>Rol</TableHead>
                                <TableHead><span className="sr-only">Acties</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((u) => {
                                const role = u.customClaims?.role as UserRole | undefined;
                                return (
                                    <TableRow key={u.uid}>
                                        <TableCell>
                                            <div className="font-medium">{u.displayName || u.email}</div>
                                            <div className="text-xs text-muted-foreground">{u.uid}</div>
                                            <div className="text-xs text-muted-foreground">{u.email}</div>
                                        </TableCell>
                                        <TableCell>
                                            {role ? (
                                                <Badge variant={role === 'examenfunctionaris' ? 'default' : 'secondary'}>
                                                    <div className="flex items-center gap-1.5">
                                                        {role === 'examenfunctionaris' ? <ShieldCheck className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                                                        <span className="capitalize">{role}</span>
                                                    </div>
                                                </Badge>
                                            ) : <Badge variant="outline">Geen rol</Badge>}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuSub>
                                                        <DropdownMenuSubTrigger>Rol Wijzigen</DropdownMenuSubTrigger>
                                                        <DropdownMenuSubContent>
                                                            <DropdownMenuRadioGroup value={role} onValueChange={(value) => handleSetRole(u.uid, value as UserRole)}>
                                                                <DropdownMenuRadioItem value="docent">Docent</DropdownMenuRadioItem>
                                                                <DropdownMenuRadioItem value="examenfunctionaris">Examenfunctionaris</DropdownMenuRadioItem>
                                                            </DropdownMenuRadioGroup>
                                                        </DropdownMenuSubContent>
                                                    </DropdownMenuSub>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
