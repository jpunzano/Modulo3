interface GrupoMusical {
    Nombre: string;
    Año:number;
    Activo:boolean;
    Estilo:string;
}

const estilonombre = "color:black; font-weight:bold; font-size:23px; background-color:#008000";

const grupo1: GrupoMusical = {
    Nombre: "The Beatles",
    Año: 1960,
    Activo: true,
    Estilo: "Pop Rock",
    };

const grupo2: GrupoMusical = {
    Nombre: "Queen",
    Año: 1970,
    Activo: false,
    Estilo: "Rock",
    };

const grupo3: GrupoMusical = {
    Nombre: "AC DC",
    Año: 1973,
    Activo: true,
    Estilo: "Hard Rock",
    };

const grupo4: GrupoMusical = {
    Nombre: "Ludwig van Beethoven",
    Año: 1770,
    Activo: false,
    Estilo: "Clásica",
    };

    const grupo5: GrupoMusical = {
    Nombre: "The Rolling Stones",
    Año: 1962,
    Activo: true,
    Estilo: "Rock",
    };


console.log("%c" + grupo1.Nombre, estilonombre);
console.log("%c" + grupo2.Nombre, estilonombre);
console.log("%c" + grupo3.Nombre, estilonombre);
console.log("%c" + grupo4.Nombre, estilonombre);
console.log("%c" + grupo5.Nombre, estilonombre);    


