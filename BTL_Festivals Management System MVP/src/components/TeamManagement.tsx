import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { 
  Users, 
  UserPlus, 
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Award,
  Target,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { mockProjects } from '../data/mockData';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'on-leave';
  joinDate: string;
  projects: string[];
  skills: string[];
  currentWorkload: number; // percentage
  productivity: number; // score out of 100
  lastActivity: string;
}

export default function TeamManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedRole, setSelectedRole] = useState('');

  // Mock team data
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'María González',
      email: 'maria.gonzalez@empresa.com',
      phone: '+57 1 234-5678',
      role: 'Project Manager Senior',
      department: 'Gestión de Proyectos',
      status: 'active',
      joinDate: '2022-03-15',
      projects: ['1', '2'],
      skills: ['Gestión de Proyectos', 'Liderazgo', 'Negociación', 'BTL', 'Eventos'],
      currentWorkload: 85,
      productivity: 92,
      lastActivity: '2024-01-28T10:30:00'
    },
    {
      id: '2',
      name: 'Carlos Ruiz',
      email: 'carlos.ruiz@empresa.com',
      phone: '+57 1 345-6789',
      role: 'Project Manager',
      department: 'Gestión de Proyectos',
      status: 'active',
      joinDate: '2023-01-20',
      projects: ['2'],
      skills: ['Gestión de Proyectos', 'Activaciones', 'Marketing Digital'],
      currentWorkload: 70,
      productivity: 88,
      lastActivity: '2024-01-28T09:15:00'
    },
    {
      id: '3',
      name: 'Ana Morales',
      email: 'ana.morales@empresa.com',
      phone: '+57 1 456-7890',
      role: 'Project Manager',
      department: 'Gestión de Proyectos',
      status: 'active',
      joinDate: '2023-06-10',
      projects: ['3'],
      skills: ['Producción', 'Coordinación', 'Fashion', 'Eventos corporativos'],
      currentWorkload: 60,
      productivity: 85,
      lastActivity: '2024-01-27T16:45:00'
    },
    {
      id: '4',
      name: 'Diego Vargas',
      email: 'diego.vargas@empresa.com',
      phone: '+57 1 567-8901',
      role: 'Coordinador de Producción',
      department: 'Producción',
      status: 'active',
      joinDate: '2022-08-05',
      projects: ['1', '3'],
      skills: ['Producción Técnica', 'Montaje', 'Logística'],
      currentWorkload: 75,
      productivity: 90,
      lastActivity: '2024-01-28T11:20:00'
    },
    {
      id: '5',
      name: 'Laura Jiménez',
      email: 'laura.jimenez@empresa.com',
      phone: '+57 1 678-9012',
      role: 'Especialista en Compras',
      department: 'Procurement',
      status: 'active',
      joinDate: '2023-02-28',
      projects: ['1', '2', '3'],
      skills: ['Negociación', 'Análisis de Proveedores', 'Control de Costos'],
      currentWorkload: 80,
      productivity: 87,
      lastActivity: '2024-01-28T08:30:00'
    },
    {
      id: '6',
      name: 'Roberto Silva',
      email: 'roberto.silva@empresa.com',
      phone: '+57 1 789-0123',
      role: 'Analista Financiero',
      department: 'Finanzas',
      status: 'on-leave',
      joinDate: '2022-11-15',
      projects: [],
      skills: ['Análisis Financiero', 'Presupuestos', 'Reportes'],
      currentWorkload: 0,
      productivity: 85,
      lastActivity: '2024-01-20T17:00:00'
    }
  ];

  const departments = Array.from(new Set(teamMembers.map(m => m.department)));
  const roles = Array.from(new Set(teamMembers.map(m => m.role)));

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = selectedDepartment === '' || member.department === selectedDepartment;
    const matchesRole = selectedRole === '' || member.role === selectedRole;

    return matchesSearch && matchesDepartment && matchesRole;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success text-success-foreground">Activo</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactivo</Badge>;
      case 'on-leave':
        return <Badge className="bg-warning text-warning-foreground">En licencia</Badge>;
      default:
        return <Badge variant="outline">Desconocido</Badge>;
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload >= 90) return 'text-red-600';
    if (workload >= 75) return 'text-yellow-600';
    if (workload >= 50) return 'text-green-600';
    return 'text-blue-600';
  };

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 90) return 'text-green-600';
    if (productivity >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO');
  };

  const getProjectsForMember = (projectIds: string[]) => {
    return mockProjects.filter(p => projectIds.includes(p.id));
  };

  // Team statistics
  const activeMembers = teamMembers.filter(m => m.status === 'active').length;
  const averageWorkload = teamMembers.reduce((sum, m) => sum + m.currentWorkload, 0) / teamMembers.length;
  const averageProductivity = teamMembers.reduce((sum, m) => sum + m.productivity, 0) / teamMembers.length;
  const overloadedMembers = teamMembers.filter(m => m.currentWorkload >= 85).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Gestión de Equipo</h1>
          <p className="text-muted-foreground">
            Administra el equipo, asignaciones y rendimiento
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Users className="h-4 w-4 mr-2" />
            Org Chart
          </Button>
          <Button>
            <UserPlus className="h-4 w-4 mr-2" />
            Agregar miembro
          </Button>
        </div>
      </div>

      {/* Team Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">Miembros Activos</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-blue-500">
              {activeMembers}
            </div>
            <p className="text-xs text-muted-foreground">
              de {teamMembers.length} totales
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Activity className="h-4 w-4 text-green-500" />
              <span className="text-sm text-muted-foreground">Carga Promedio</span>
            </div>
            <div className={`text-2xl font-semibold mt-1 ${getWorkloadColor(averageWorkload)}`}>
              {averageWorkload.toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              capacidad utilizada
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">Productividad</span>
            </div>
            <div className={`text-2xl font-semibold mt-1 ${getProductivityColor(averageProductivity)}`}>
              {averageProductivity.toFixed(0)}%
            </div>
            <p className="text-xs text-muted-foreground">
              score promedio
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-muted-foreground">Sobrecarga</span>
            </div>
            <div className="text-2xl font-semibold mt-1 text-red-500">
              {overloadedMembers}
            </div>
            <p className="text-xs text-muted-foreground">
              miembros +85%
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="team" className="space-y-6">
        <TabsList>
          <TabsTrigger value="team">Equipo</TabsTrigger>
          <TabsTrigger value="workload">Carga de Trabajo</TabsTrigger>
          <TabsTrigger value="performance">Rendimiento</TabsTrigger>
          <TabsTrigger value="organization">Organización</TabsTrigger>
        </TabsList>

        <TabsContent value="team" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Buscar miembros del equipo..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <select 
                  value={selectedDepartment} 
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="border border-border rounded px-3 py-2 text-sm bg-background"
                >
                  <option value="">Todos los departamentos</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>

                <select 
                  value={selectedRole} 
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="border border-border rounded px-3 py-2 text-sm bg-background"
                >
                  <option value="">Todos los roles</option>
                  {roles.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>

                {(searchTerm || selectedDepartment || selectedRole) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedDepartment('');
                      setSelectedRole('');
                    }}
                  >
                    Limpiar filtros
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Team Table */}
          <Card>
            <CardHeader>
              <CardTitle>Miembros del Equipo ({filteredMembers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Miembro</TableHead>
                    <TableHead>Rol y Departamento</TableHead>
                    <TableHead>Contacto</TableHead>
                    <TableHead>Proyectos</TableHead>
                    <TableHead>Carga</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => {
                    const memberProjects = getProjectsForMember(member.projects);
                    
                    return (
                      <TableRow key={member.id} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={member.avatar} />
                              <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{member.name}</div>
                              <div className="text-sm text-muted-foreground">
                                Desde {formatDate(member.joinDate)}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{member.role}</div>
                            <div className="text-sm text-muted-foreground">{member.department}</div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1 text-sm">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              <span>{member.email}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-sm">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span>{member.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-1">
                            {memberProjects.slice(0, 2).map(project => (
                              <Badge key={project.id} variant="outline" className="text-xs">
                                {project.name.substring(0, 20)}...
                              </Badge>
                            ))}
                            {memberProjects.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{memberProjects.length - 2} más
                              </Badge>
                            )}
                            {memberProjects.length === 0 && (
                              <span className="text-xs text-muted-foreground">Sin asignaciones</span>
                            )}
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-1">
                            <div className={`font-medium ${getWorkloadColor(member.currentWorkload)}`}>
                              {member.currentWorkload}%
                            </div>
                            <div className="w-20 bg-muted rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  member.currentWorkload >= 85 ? 'bg-red-500' : 
                                  member.currentWorkload >= 70 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${Math.min(member.currentWorkload, 100)}%` }}
                              />
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          {getStatusBadge(member.status)}
                        </TableCell>
                        
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Editar perfil
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Briefcase className="h-4 w-4 mr-2" />
                                Asignar proyecto
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Calendar className="h-4 w-4 mr-2" />
                                Ver calendario
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Desactivar
                              </DropdownMenuItem>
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
        </TabsContent>

        <TabsContent value="workload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Distribución de Carga de Trabajo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {filteredMembers.map((member) => (
                  <div key={member.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">{getInitials(member.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-sm">{member.name}</div>
                          <div className="text-xs text-muted-foreground">{member.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-medium ${getWorkloadColor(member.currentWorkload)}`}>
                          {member.currentWorkload}%
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {member.projects.length} proyectos
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-300 ${
                          member.currentWorkload >= 90 ? 'bg-red-500' : 
                          member.currentWorkload >= 85 ? 'bg-red-400' :
                          member.currentWorkload >= 75 ? 'bg-yellow-500' : 
                          member.currentWorkload >= 50 ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${Math.min(member.currentWorkload, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Métricas de Rendimiento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMembers.map((member) => (
                  <Card key={member.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3 mb-4">
                        <Avatar>
                          <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Productividad:</span>
                          <span className={`font-medium ${getProductivityColor(member.productivity)}`}>
                            {member.productivity}%
                          </span>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>Proyectos activos:</span>
                          <span className="font-medium">{member.projects.length}</span>
                        </div>
                        
                        <div className="flex justify-between text-sm">
                          <span>Última actividad:</span>
                          <span className="text-muted-foreground">
                            {new Date(member.lastActivity).toLocaleDateString('es-CO')}
                          </span>
                        </div>
                        
                        <div className="pt-2 border-t">
                          <div className="flex flex-wrap gap-1">
                            {member.skills.slice(0, 3).map(skill => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {member.skills.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{member.skills.length - 3}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="organization" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Por Departamento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departments.map(dept => {
                    const deptMembers = teamMembers.filter(m => m.department === dept);
                    const activeInDept = deptMembers.filter(m => m.status === 'active').length;
                    
                    return (
                      <div key={dept} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{dept}</h4>
                          <p className="text-sm text-muted-foreground">
                            {activeInDept} activos de {deptMembers.length} totales
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">
                            {deptMembers.length} miembros
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Por Rol</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {roles.map(role => {
                    const roleMembers = teamMembers.filter(m => m.role === role);
                    const avgWorkload = roleMembers.reduce((sum, m) => sum + m.currentWorkload, 0) / roleMembers.length;
                    
                    return (
                      <div key={role} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{role}</h4>
                          <p className="text-sm text-muted-foreground">
                            Carga promedio: {avgWorkload.toFixed(0)}%
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">
                            {roleMembers.length} personas
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}