using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Recensione_Libro.Models
{
    public class Libro
    {
        public int IDLibro { get; set; }
        public string Titolo { get; set; }
        public int Anno_Pubblicazione { get; set; }

        public Libro(string titolo, int anno)
        {
            this.Titolo = titolo;
            this.Anno_Pubblicazione = anno;
        }

        public Libro(int anno) { 
            this.Anno_Pubblicazione = anno;
        }

        public Libro(string titolo) { 
            this.Titolo= titolo;
        }
    }
}