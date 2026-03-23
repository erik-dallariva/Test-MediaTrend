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
        public DateTime Anno_Pubblicazione { get; set; }

        public Libro(string titolo, DateTime anno)
        {
            this.Titolo = titolo;
            this.Anno_Pubblicazione = anno;
        }

        public Libro(DateTime anno) { 
            this.Anno_Pubblicazione = anno;
        }

        public Libro(string titolo) { 
            this.Titolo= titolo;
        }
    }
}