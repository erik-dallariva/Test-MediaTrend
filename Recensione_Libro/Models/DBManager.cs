using Recensione_Libro.Models;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data.SqlClient;
using System.Drawing;
using System.Linq;
using System.Text.RegularExpressions;
using System.Web;

namespace Recensione_Libro.Models
{
    public class DBManager
    {
        private string str_conn = ConfigurationManager.ConnectionStrings["Recensione"].ConnectionString;

        public List<string> PopolaSelectTitoli(Libro libro)
        {
            List<string> listaTitoli = new List<string>();
            using (SqlConnection conn = new SqlConnection(str_conn)) {
                string query = "SELECT DISTINCT Titolo FROM Libro ORDER BY Titolo ASC";
                SqlCommand cmd1 = new SqlCommand(query, conn);
                conn.Open();
                SqlDataReader reader = cmd1.ExecuteReader();

                //creo una stringa con i risultati ottenuti
                while (reader.Read())
                {
                    string info = $"{reader["Titolo"]}";
                    listaTitoli.Add(info);
                }
                conn.Close();
            }
            return listaTitoli;
        }
        public void InserisciLibro(Libro libro, List<Autore> autori)
        {
            using (SqlConnection conn = new SqlConnection(str_conn))
            {
                //inserimento libro nel db
                string query1 = "INSERT INTO Libro (Titolo, Anno_Pubblicazione) VALUES (@titolo, @anno); SELECT SCOPE_IDENTITY();";
                SqlCommand cmd1 = new SqlCommand(query1, conn);
                cmd1.Parameters.AddWithValue("@titolo", libro.Titolo);
                cmd1.Parameters.AddWithValue("@anno", libro.Anno_Pubblicazione);
                conn.Open();
                int idLibroCreato = Convert.ToInt32(cmd1.ExecuteScalar());
                conn.Close();

                foreach (Autore autore in autori) //foreach per inserire nel db più autori
                {
                    //inserisco autore nel db
                    string query2 = "INSERT INTO Autore (Nome, Cognome) VALUES (@nome, @cognome); SELECT SCOPE_IDENTITY();";
                    SqlCommand cmd2 = new SqlCommand(query2, conn);
                    cmd2.Parameters.AddWithValue("@nome", autore.Nome);
                    cmd2.Parameters.AddWithValue("@cognome", autore.Cognome);
                    conn.Open();
                    int idAutoreCreato = Convert.ToInt32(cmd2.ExecuteScalar());
                    conn.Close();

                    //popolo la "tabella ponte" tra autore e libro
                    string queryRelazione = "INSERT INTO AutoreLibro (IDLibro, IDAutore) VALUES (@idL, @idA)";
                    SqlCommand cmd3 = new SqlCommand(queryRelazione, conn);
                    cmd3.Parameters.AddWithValue("@idL", idLibroCreato);
                    cmd3.Parameters.AddWithValue("@idA", idAutoreCreato);
                    conn.Open();
                    cmd3.ExecuteNonQuery();
                    conn.Close();
                }
            }
        }

        public void InserisciRecensione(Recensione rec, Libro libro)
        {
            using (SqlConnection conn = new SqlConnection(str_conn))
            {
                //ottenere l'id di un libro
                string query1 = "SELECT IDLibro FROM Libro WHERE Titolo = @titolo";
                SqlCommand cmd1 = new SqlCommand(query1, conn);
                cmd1.Parameters.AddWithValue("@titolo", libro.Titolo);

                conn.Open();
                object result = cmd1.ExecuteScalar();
                conn.Close();

                if (result != null)
                {
                    int idTrovato = Convert.ToInt32(result);

                    //inserisco una recensione nel db con l'id libro che ho ottenuto
                    string query2 = "INSERT INTO Recensione (Punteggio, IDLibro) VALUES (@punti, @idL)";
                    SqlCommand cmd2 = new SqlCommand(query2, conn);
                    cmd2.Parameters.AddWithValue("@punti", rec.Punteggio);
                    cmd2.Parameters.AddWithValue("@idL", result);
                    conn.Open();
                    cmd2.ExecuteNonQuery();
                    conn.Close();
                }
                else
                {
                    throw new Exception("Libro non trovato: " + libro.Titolo);
                }
            }
        }

        
        public List<string> VisualizzaAutoriAnno(Libro libro)
        {
            List<string> risultati = new List<string>();

            using (SqlConnection conn = new SqlConnection(str_conn))
            {
                //ottengo i titolo e autori in base all'anno inserito
                string query1 = "SELECT L.Titolo, A.Nome, A.Cognome " +
                                "FROM Libro L INNER JOIN AutoreLibro AL ON L.IDLibro = AL.IDLibro " +
                                "INNER JOIN Autore A ON AL.IDAutore = A.IDAutore " +
                                "WHERE L.Anno_Pubblicazione = @anno ";
                SqlCommand cmd1 = new SqlCommand(query1, conn);
                cmd1.Parameters.AddWithValue("@anno", libro.Anno_Pubblicazione);
                conn.Open();
                SqlDataReader reader = cmd1.ExecuteReader();

                //creo una stringa con i risultati ottenuti
                while (reader.Read())
                {
                    string info = $"{reader["Nome"]}|{reader["Cognome"]}|{reader["Titolo"]}";
                    risultati.Add(info);
                }
                conn.Close();

            }
            return risultati;
        }

        
        public List<string> VisualizzaAutori()
        {
            List<string> risultati = new List<string>();

            using (SqlConnection conn = new SqlConnection(str_conn))
            {
                //ottento titoli e autori
                string query1 = "SELECT L.Titolo, A.Nome, A.Cognome " +
                                "FROM Libro L INNER JOIN AutoreLibro AL ON L.IDLibro = AL.IDLibro " +
                                "INNER JOIN Autore A ON AL.IDAutore = A.IDAutore";
                SqlCommand cmd1 = new SqlCommand(query1, conn);
                conn.Open();
                SqlDataReader reader = cmd1.ExecuteReader();

                //creo una stringa con i risultati ottenuti
                while (reader.Read())
                {
                    string info = $"{reader["Nome"]}|{reader["Cognome"]}|{reader["Titolo"]}";
                    risultati.Add(info);
                }
                conn.Close();

            }
            return risultati;
        }

        public List<string> VisualizzaRecensioni(Recensione recensione)
        {
            List<string> risultati = new List<string>();

            using (SqlConnection conn = new SqlConnection(str_conn))
            {
                //ottengo il titolo, numero di recensioni e media dei libri che hanno recensione > a quella inserita
                string query1 = "SELECT L.Titolo, COUNT(R.IDRecensione) AS NumeroRecensioni, AVG(CAST(R.Punteggio AS FLOAT)) AS Media " +
                                "FROM Libro L INNER JOIN Recensione R ON L.IDLibro = R.IDLibro " +
                                "GROUP BY L.Titolo, L.IDLibro " +
                                "HAVING AVG(CAST(R.Punteggio AS FLOAT)) > @punteggio ";
                SqlCommand cmd1 = new SqlCommand(query1, conn);
                cmd1.Parameters.AddWithValue("@punteggio", recensione.Punteggio);
                conn.Open();
                SqlDataReader reader = cmd1.ExecuteReader();

                //creo una stringa con i risultati ottenuti
                while (reader.Read())
                {
                    string info = $"{reader["Titolo"]}|{reader["NumeroRecensioni"]}|{Convert.ToDouble(reader["Media"]):0.00}";
                    risultati.Add(info);
                }
                conn.Close();

            }
            return risultati;
        }
    }
}