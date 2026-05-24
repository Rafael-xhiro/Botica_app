import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class MedicamentosService {

medicamentos=[

{
id:1,
nombre:'Paracetamol',
descripcion:'500mg caja x10',
precio:5,
categoria:'Dolor',
stock:20,
imagen:'assets/medicamentos/paracetamol.jpg',
cantidad:0
},

{
id:2,
nombre:'Ibuprofeno',
descripcion:'400mg caja x10',
precio:8,
categoria:'Dolor',
stock:15,
imagen:'assets/medicamentos/ibuprofeno.jpg',
cantidad:0
},

{
id:4,
nombre:'Jarabe para tos',
descripcion:'120ml',
precio:15,
categoria:'Jarabes',
stock:8,
imagen:'assets/medicamentos/jarabe.jpg',
cantidad:0
}, 

{
id:5,
nombre:'Alcohol',
descripcion:'250ml',
precio:7,
categoria:'Primeros auxilios',
stock:30,
imagen:'assets/medicamentos/alcohol.jpg',
cantidad:0
}

];

constructor() {}

getMedicamentos(){

return this.medicamentos;

}

}