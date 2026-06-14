import 'dotenv/config'
import express from 'express'
const app =express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

app.listen(PORT, () =>{
    console.info(`✅ Servidor corriendo en puerto http://localhost:${PORT}`);

});
const datos = [
  { id: 1, nombre: "Alejandro García", email: "alejandro.garcia@email.c", nota: 8.5 },
  { id: 2, nombre: "Beatriz López", email: "b.lopez99@email.com", nota: 9.2 },
  { id: 3, nombre: "Carlos Mendoza", email: "mendoza.carlos@email.c", nota: 7.8 },
  { id: 4, nombre: "Diana Martínez", email: "diana.mtz@email.com", nota: 9.5 },
  { id: 5, nombre: "Eduardo Torres", email: "e.torres.edu@email.com", nota: 6.4 },
  { id: 6, nombre: "Fernanda Ruiz", email: "fer.ruiz.v@email.com", nota: 8.8 },
  { id: 7, nombre: "Gabriel Soto", email: "g.soto_prof@email.com", nota: 7.3 },
  { id: 8, nombre: "Helena Castro", email: "helena.castro@email.com", nota: 4.1 },
  { id: 9, nombre: "Iván Delgado", email: "delgado.ivan@email.com", nota: 8.2 },
  { id: 10, nombre: "Julia Ortega", email: "j.ortega.msn@email.com", nota: 9.7 },
  { id: 11, nombre: "Kevin Blanca", email: "k.blanca88@email.com", nota: 5.0 },
  { id: 12, nombre: "Laura Méndez", email: "laura.mendez@email.com", nota: 8.9 },
  { id: 13, nombre: "Mario Silva", email: "silva.mario@email.com", nota: 7.5 },
  { id: 14, nombre: "Natalia Ríos", email: "n.rios.academia@email.c", nota: 9.3 },
  { id: 15, nombre: "Oscar Peña", email: "oscar.pena@email.com", nota: 3.5 },
  { id: 16, nombre: "Patricia Luna", email: "p.luna.vance@email.com", nota: 8.6 },
  { id: 17, nombre: "Quique Jara", email: "quique.jara@email.com", nota: 7.0 },
  { id: 18, nombre: "Rosa Valdés", email: "r.valdes.g@email.com", nota: 9.4 },
  { id: 19, nombre: "Sergio Pardo", email: "sergio.pardo@email.com", nota: 6.8 },
  { id: 20, nombre: "Teresa Vega", email: "t.vega.solis@email.com", nota: 9.0 }
];
//GET
app.get('/',(req,res)=>{
   res.json({
    message:"Api tarea de modulo 6",
   })
})
// mostrar todos los estudiantes
app.get('/datos',(req,res) =>{
   if(!datos){
    return res.status(404).json({
        error:"no existen los datos de estudiantes",
    });
   }
   res.json(datos);
});

//mostrar un estudiante  por id

app.get('/datos/:id',(req,res)=>{
     const estudiante=datos.find((a)=> a.id===Number(req.params.id));
     if(!estudiante){
        return res.status(404).json({
            message:"El estudiante no se encontro",
        });
     }
     res.json(estudiante);
});
//POST
//Registrar estudiante
 app.post('/datos',(req,res)=>{
   if(
     req.body === undefined ||
    req.body.nombre === undefined ||
    req.body.email === undefined ||
    req.body.nota === undefined){
        return res.status(400).json({
            message: "Debes proporcionar nombre, email y nota",
        });
    }
    const {nombre,email, nota} =req.body;
    const nuevoEstudiante={
        id: datos.length+1,
        nombre,
        email,
        nota,
    };
    datos.push(nuevoEstudiante);
    res.status(201).json({
        message:'Alumno registrado existosamente',
        datos: nuevoEstudiante,
    });
 });
//PUT
//Actualizar un estudiante por id
 app.put('/datos/:id',(req,res)=>{
    const estudiante=datos.find((a) =>a.id===Number(req.params.id));
    if(!estudiante){
        return res.status(404).json({
            error:'Estudiante no encontrado',
        });
    }
    const{nombre,email,nota}=req.body;
    estudiante.nombre=nombre;
    estudiante.email=email;
    estudiante.nota=nota;
    res.json({
        message:'Estudiante Actualizado',
        estudiante,
    })
 });
//DELETE
app.delete('/datos/:id',(req,res)=>{
    const estudiante=datos.findIndex((a)=> a.id=== Number(req.params.id));
    if(estudiante=== -1){
        return res.status(404).json({
            message:'Estudinate no encontrado',
        });   
    }
    datos.splice(estudiante,1);
    res.status(204).send();
});
// Captura  de solicitud que no encuentre alguna ruta
app.use((req,res)=>{
    res.status(404).json({
        error:'ruta no encontrada',
    });
});
