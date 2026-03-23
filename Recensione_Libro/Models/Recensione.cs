using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Recensione_Libro.Models
{
    public class Recensione
    {
        public int IDRecensione { get; set; }
        public int Punteggio { get; set; }
        public int IDLibro { get; set; }

        public Recensione(int punteggio) { 
            this.Punteggio = punteggio;
        }
    }
}