using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Recensione_Libro.Models
{
    public class Autore
    {
        public int IDAutore { get; set; }
        public string Nome { get; set; }
        public string Cognome { get; set; }

        public Autore(string nome, string cognome)
        {
            this.Nome = nome;
            this.Cognome = cognome;
        }
    }
}