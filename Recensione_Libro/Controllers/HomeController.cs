using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Recensione_Libro.Models;

namespace Recensione_Libro.Controllers
{
    public class HomeController : Controller
    {
        DBManager db = new DBManager();

        [HttpPost]
        public JsonResult PopolaTitoli(string titolo)
        {
            try
            {
                Libro libro = new Libro(titolo);

                //chiamo la funzione per interrogare il db
                var listaTitoli = db.PopolaSelectTitoli(libro);

                return Json(new { success = true, data = listaTitoli }); //ritorno allo script una lista con i valori ottenuti dal db
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }
        public JsonResult InserisciNuovoLibro(string titolo, int anno, string nome, string cognome)
        {
            try
            {
                //faccio lo split degli elementi ed effettuo un controllo per verificare che non siano vuoti e tolgo spazi superflui
                var nomi = nome.Split(',')
                               .Select(n => n.Trim())
                               .Where(n => !string.IsNullOrEmpty(n))
                               .ToList();

                //faccio lo split degli elementi ed effettuo un controllo per verificare che non siano vuoti e tolgo spazi superflui
                var cognomi = cognome.Split(',')
                                     .Select(c => c.Trim())
                                     .Where(c => !string.IsNullOrEmpty(c))
                                     .ToList();

                //controllo che ciascun autore abbia un cognome
                if (nomi.Count != cognomi.Count)
                {
                    return Json(new { success = false, message = "Il numero di nomi non corrisponde al numero di cognomi" });
                }

                //controllo per non inserire più di 5 autori
                if (nomi.Count > 5)
                {
                    return Json(new { success = false, message = "Puoi inserire al massimo 5 autori." });
                }

                Libro libro = new Libro(titolo, anno);

                List<Autore> listaAutori = new List<Autore>();
                for (int i = 0; i < nomi.Count; i++)  //for per inserire i dati in Autore
                {
                    listaAutori.Add(new Autore(nomi[i], cognomi[i]));
                }

                //chiamo la funzione per interrogare il db
                db.InserisciLibro(libro, listaAutori);

                return Json(new { success = true, message = "Libro e Autore salvati con successo" }); //invio il messaggio in caso di successo
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        public JsonResult InserisciNuovaRecensione(string titolo, int punteggio)
        {
            try
            {
                Recensione recensione = new Recensione(punteggio);
                Libro libro = new Libro(titolo);

                //chiamo la funzione per interrogare il db
                db.InserisciRecensione(recensione, libro);

                return Json(new { success = true, message = "Recensione salvata con successo" }); //invio il messaggio in caso di successo
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        public JsonResult VisualizzaAutoriDaAnno(int anno)
        {
            try
            {
                Libro libro = new Libro(anno);

                //chiamo la funzione per interrogare il db
                var listaAutori = db.VisualizzaAutoriAnno(libro);

                return Json(new { success = true, data = listaAutori }); //ritorno allo script una lista con i valori ottenuti dal db
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        public JsonResult VisualizzaTuttiAutori()
        {
            try
            {
                //chiamo la funzione per interrogare il db
                var listaAutori =  db.VisualizzaAutori();

                return Json(new { success = true, data = listaAutori }, JsonRequestBehavior.AllowGet); //ritorno allo script una lista con i valori ottenuti dal db
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
            }

        public JsonResult VisualizzaTutteRecensioni(int punteggio)
        {
            try
            {
                Recensione recensione = new Recensione(punteggio);

                //chiamo la funzione per interrogare il db
                var listaLibri = db.VisualizzaRecensioni(recensione);

                return Json(new { success = true, data = listaLibri }); //ritorno allo script una lista con i valori ottenuti dal db
            }
            catch (Exception ex)
            {
                return Json(new { success = false, message = ex.Message });
            }
        }

        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }
    }
}