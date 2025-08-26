import React from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { 
  Download, 
  Plus, 
  Edit, 
  Search, 
  Calendar,
  User,
  Building
} from 'lucide-react';

export default function UIKitShowcase() {
  return (
    <div className="p-6 space-y-8">
      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle>Typography - Inter Font Family</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h1 className="mb-2">Heading 1 - 32px Semibold</h1>
            <p className="text-muted-foreground text-sm">font-size: 2rem; font-weight: 600;</p>
          </div>
          <div>
            <h2 className="mb-2">Heading 2 - 24px Semibold</h2>
            <p className="text-muted-foreground text-sm">font-size: 1.5rem; font-weight: 600;</p>
          </div>
          <div>
            <h3 className="mb-2">Heading 3 - 20px Semibold</h3>
            <p className="text-muted-foreground text-sm">font-size: 1.25rem; font-weight: 600;</p>
          </div>
          <div>
            <h4 className="mb-2">Heading 4 - 16px Medium</h4>
            <p className="text-muted-foreground text-sm">font-size: 1rem; font-weight: 500;</p>
          </div>
          <div>
            <p className="mb-2">Body Text - 16px Regular</p>
            <p className="text-muted-foreground text-sm">font-size: 1rem; font-weight: 400;</p>
          </div>
          <div>
            <p className="text-sm mb-2">Small Text - 14px Regular</p>
            <p className="text-muted-foreground text-sm">font-size: 0.875rem; font-weight: 400;</p>
          </div>
          <div>
            <p className="text-xs mb-2">Extra Small - 12px Regular</p>
            <p className="text-muted-foreground text-sm">font-size: 0.75rem; font-weight: 400;</p>
          </div>
        </CardContent>
      </Card>

      {/* Colors */}
      <Card>
        <CardHeader>
          <CardTitle>Color Tokens</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Primary Colors */}
            <div>
              <h4 className="mb-3">Primary</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#6F4AE6</p>
                    <p className="text-xs text-muted-foreground">Primary</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-hover rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#5B3DCA</p>
                    <p className="text-xs text-muted-foreground">Primary Hover</p>
                  </div>
                </div>
              </div>
            </div>

            {/* System Colors */}
            <div>
              <h4 className="mb-3">System</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-success rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#2FB67E</p>
                    <p className="text-xs text-muted-foreground">Success</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-destructive rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#E5484D</p>
                    <p className="text-xs text-muted-foreground">Error</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-info rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#0A84FF</p>
                    <p className="text-xs text-muted-foreground">Info</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-warning rounded"></div>
                  <div>
                    <p className="text-sm font-medium">#F59E0B</p>
                    <p className="text-xs text-muted-foreground">Warning</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Neutral Grays */}
            <div>
              <h4 className="mb-3">Neutrals</h4>
              <div className="space-y-1">
                {[
                  { name: '50', value: '#fafafa' },
                  { name: '100', value: '#f5f5f5' },
                  { name: '200', value: '#e5e5e5' },
                  { name: '300', value: '#d4d4d4' },
                  { name: '400', value: '#a3a3a3' },
                  { name: '500', value: '#737373' },
                  { name: '600', value: '#525252' },
                  { name: '700', value: '#404040' },
                  { name: '800', value: '#262626' },
                  { name: '900', value: '#171717' },
                ].map((color) => (
                  <div key={color.name} className="flex items-center space-x-2">
                    <div 
                      className="w-4 h-4 rounded border"
                      style={{ backgroundColor: color.value }}
                    ></div>
                    <p className="text-xs">{color.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="mb-3">Primary</h4>
              <div className="space-y-2">
                <Button>Default</Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  With Icon
                </Button>
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Secondary</h4>
              <div className="space-y-2">
                <Button variant="outline">Outline</Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  With Icon
                </Button>
                <Button variant="outline" size="sm">Small</Button>
                <Button variant="outline" size="lg">Large</Button>
                <Button variant="outline" disabled>Disabled</Button>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Ghost</h4>
              <div className="space-y-2">
                <Button variant="ghost">Ghost</Button>
                <Button variant="ghost">
                  <Edit className="h-4 w-4 mr-2" />
                  With Icon
                </Button>
                <Button variant="ghost" size="sm">Small</Button>
                <Button variant="ghost" size="lg">Large</Button>
                <Button variant="ghost" disabled>Disabled</Button>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Destructive</h4>
              <div className="space-y-2">
                <Button variant="destructive">Destructive</Button>
                <Button variant="destructive" size="sm">Small</Button>
                <Button variant="destructive" disabled>Disabled</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Badges/Chips */}
      <Card>
        <CardHeader>
          <CardTitle>Badges & Status Chips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="mb-3">PEP Status</h4>
              <div className="space-y-2">
                <Badge className="bg-neutral-500 text-white">Pendiente</Badge>
                <Badge className="bg-info text-info-foreground">Solicitado</Badge>
                <Badge className="bg-primary text-primary-foreground">Asignado</Badge>
                <Badge className="bg-warning text-warning-foreground">En actualización</Badge>
                <Badge className="bg-success text-success-foreground">Cerrado</Badge>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Project Status</h4>
              <div className="space-y-2">
                <Badge className="bg-neutral-400 text-white">Borrador</Badge>
                <Badge className="bg-info text-info-foreground">Aprobado</Badge>
                <Badge className="bg-warning text-warning-foreground">En ejecución</Badge>
                <Badge className="bg-success text-success-foreground">Cerrado</Badge>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Deviation Status</h4>
              <div className="space-y-2">
                <Badge className="bg-success text-success-foreground">Ahorro</Badge>
                <Badge variant="secondary">Neutro</Badge>
                <Badge className="bg-destructive text-destructive-foreground">Sobrecosto</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form Elements */}
      <Card>
        <CardHeader>
          <CardTitle>Form Elements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <Label htmlFor="text-input">Text Input</Label>
                <Input id="text-input" placeholder="Enter text..." />
              </div>
              
              <div>
                <Label htmlFor="search-input">Search Input</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="search-input" placeholder="Search..." className="pl-10" />
                </div>
              </div>

              <div>
                <Label htmlFor="disabled-input">Disabled Input</Label>
                <Input id="disabled-input" placeholder="Disabled" disabled />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="number-input">Number Input</Label>
                <Input id="number-input" type="number" placeholder="0" />
              </div>

              <div>
                <Label htmlFor="date-input">Date Input</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="date-input" type="date" className="pl-10" />
                </div>
              </div>

              <div>
                <Label htmlFor="email-input">Email Input</Label>
                <Input id="email-input" type="email" placeholder="email@example.com" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Icons */}
      <Card>
        <CardHeader>
          <CardTitle>Iconography - Lucide React</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="mb-3">Actions</h4>
              <div className="flex flex-wrap gap-3">
                <Plus className="h-5 w-5" />
                <Edit className="h-5 w-5" />
                <Download className="h-5 w-5" />
                <Search className="h-5 w-5" />
              </div>
            </div>

            <div>
              <h4 className="mb-3">Navigation</h4>
              <div className="flex flex-wrap gap-3">
                <Calendar className="h-5 w-5" />
                <User className="h-5 w-5" />
                <Building className="h-5 w-5" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}