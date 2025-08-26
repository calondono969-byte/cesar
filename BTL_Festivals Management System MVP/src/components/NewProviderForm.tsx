import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { 
  Plus, 
  Building, 
  Mail, 
  Phone, 
  Star,
  Percent,
  AlertTriangle,
  CheckCircle,
  User
} from 'lucide-react';
import { Provider, Category } from '../types';

interface NewProviderFormProps {
  onProviderCreate: (provider: Omit<Provider, 'id'>) => void;
  trigger?: React.ReactNode;
}

export default function NewProviderForm({ onProviderCreate, trigger }: NewProviderFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState({
    name: '',
    category: '' as Category | '',
    email: '',
    phone: '',
    defaultMarkup: 20,
    rating: 4.0,
    isPreferred: false,
    description: '',
    website: '',
    contactPerson: '',
    address: ''
  });

  const categories: Category[] = [
    'Transporte',
    'Montaje', 
    'Escenografía',
    'Talento',
    'Venue',
    'Producción',
    'Marketing',
    'Catering',
    'Seguridad',
    'Audio/Video'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del proveedor es obligatorio';
    }

    if (!formData.category) {
      newErrors.category = 'Debe seleccionar una categoría';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Formato de email inválido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone.replace(/[\s-()]/g, ''))) {
      newErrors.phone = 'Formato de teléfono inválido';
    }

    if (formData.defaultMarkup < 0 || formData.defaultMarkup > 100) {
      newErrors.defaultMarkup = 'El markup debe estar entre 0% y 100%';
    }

    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'El rating debe estar entre 1 y 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newProvider: Omit<Provider, 'id'> = {
        name: formData.name.trim(),
        category: formData.category as Category,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        defaultMarkup: formData.defaultMarkup,
        rating: formData.rating,
        isPreferred: formData.isPreferred
      };

      onProviderCreate(newProvider);
      
      // Reset form
      setFormData({
        name: '',
        category: '' as Category | '',
        email: '',
        phone: '',
        defaultMarkup: 20,
        rating: 4.0,
        isPreferred: false,
        description: '',
        website: '',
        contactPerson: '',
        address: ''
      });
      
      setErrors({});
      setIsOpen(false);
      
    } catch (error) {
      setErrors({ submit: 'Error al crear el proveedor. Intente nuevamente.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      'Escenografía': 'bg-indigo-500 text-white',
      'Audio/Video': 'bg-red-500 text-white',
      'Talento': 'bg-yellow-600 text-white',
      'Seguridad': 'bg-gray-600 text-white',
      'Venue': 'bg-green-600 text-white',
      'Producción': 'bg-purple-600 text-white',
      'Montaje': 'bg-blue-600 text-white',
      'Transporte': 'bg-orange-600 text-white',
      'Marketing': 'bg-pink-600 text-white',
      'Catering': 'bg-emerald-600 text-white'
    };
    return colors[category as keyof typeof colors] || 'bg-neutral-600 text-white';
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Proveedor
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5 text-primary" />
            <span>Agregar Nuevo Proveedor</span>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información Básica</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Nombre del Proveedor <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Ej: Pro Audio Colombia S.A.S"
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive flex items-center space-x-1">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Categoría Principal <span className="text-destructive">*</span>
                  </Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => handleInputChange('category', value)}
                  >
                    <SelectTrigger className={errors.category ? 'border-destructive' : ''}>
                      <SelectValue placeholder="Seleccionar categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 rounded-full ${getCategoryBadge(category)}`}></div>
                            <span>{category}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-destructive flex items-center space-x-1">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{errors.category}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción de Servicios</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Breve descripción de los servicios que ofrece el proveedor..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Información de Contacto</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="contacto@proveedor.com"
                    className={errors.email ? 'border-destructive' : ''}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive flex items-center space-x-1">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Teléfono <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+57 1 234-5678"
                    className={errors.phone ? 'border-destructive' : ''}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive flex items-center space-x-1">
                      <AlertTriangle className="h-3 w-3" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Persona de Contacto</Label>
                  <Input
                    id="contactPerson"
                    value={formData.contactPerson}
                    onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                    placeholder="Nombre del contacto principal"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Sitio Web</Label>
                  <Input
                    id="website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    placeholder="https://www.proveedor.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Calle 123 #45-67, Bogotá, Colombia"
                />
              </div>
            </CardContent>
          </Card>

          {/* Business Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Percent className="h-4 w-4" />
                <span>Configuración Comercial</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>
                      Markup por Defecto: {formData.defaultMarkup}%
                    </Label>
                    <Slider
                      value={[formData.defaultMarkup]}
                      onValueChange={(value) => handleInputChange('defaultMarkup', value[0])}
                      max={100}
                      min={0}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>0%</span>
                      <span>50%</span>
                      <span>100%</span>
                    </div>
                    {errors.defaultMarkup && (
                      <p className="text-sm text-destructive flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.defaultMarkup}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>
                      Rating de Calidad: {formData.rating}/5
                    </Label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleInputChange('rating', star)}
                          className={`p-1 rounded transition-colors ${
                            star <= formData.rating 
                              ? 'text-yellow-500 hover:text-yellow-600' 
                              : 'text-muted-foreground hover:text-yellow-400'
                          }`}
                        >
                          <Star 
                            className={`h-6 w-6 ${
                              star <= formData.rating ? 'fill-current' : ''
                            }`} 
                          />
                        </button>
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">
                        ({formData.rating} estrellas)
                      </span>
                    </div>
                    {errors.rating && (
                      <p className="text-sm text-destructive flex items-center space-x-1">
                        <AlertTriangle className="h-3 w-3" />
                        <span>{errors.rating}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isPreferred"
                  checked={formData.isPreferred}
                  onCheckedChange={(checked) => handleInputChange('isPreferred', checked)}
                />
                <Label htmlFor="isPreferred" className="flex items-center space-x-2">
                  <span>Marcar como Proveedor Preferido</span>
                  <Badge variant={formData.isPreferred ? "default" : "outline"} className="text-xs">
                    {formData.isPreferred ? 'Preferido' : 'Estándar'}
                  </Badge>
                </Label>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Nota:</strong> El markup por defecto se aplicará automáticamente a nuevos ítems 
                  presupuestales de este proveedor. Los proveedores preferidos aparecerán primero en las 
                  listas de selección.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Preview */}
          {formData.name && formData.category && (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Vista Previa</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-semibold">{formData.name}</h4>
                      {formData.isPreferred && (
                        <Badge className="bg-primary text-primary-foreground">Preferido</Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getCategoryBadge(formData.category)}>
                        {formData.category}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < formData.rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground">({formData.rating})</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      {formData.email && (
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3" />
                          <span>{formData.email}</span>
                        </div>
                      )}
                      {formData.phone && (
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{formData.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Markup por defecto</div>
                    <div className="text-lg font-semibold text-primary">{formData.defaultMarkup}%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {errors.submit && (
            <Alert className="border-destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{errors.submit}</AlertDescription>
            </Alert>
          )}

          <DialogFooter className="flex space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Creando...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Crear Proveedor
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}