function ShowPage(pageId) {
    const pages = document.querySelectorAll('.page');  //prelevo tutte le pagine con la classe '.page-content'
    pages.forEach(page => page.classList.remove('active-page'));  //rimuovo la classe 'active-page'

    const activePage = document.getElementById(pageId);  //prendo la pagina selezionata
    if (activePage) {
        activePage.classList.add('active-page');  //gli attribuisco la classe 'active-page' alla pagina selezionata
    }
}

function ShowInfo(info, input, titolo) {
    var testo = document.querySelectorAll('.testo');
    testo.forEach(testo => testo.classList.remove('testo-evidenziato'));
    var title = document.getElementById(titolo);
    title.classList.add('testo-evidenziato');

    const msg = document.getElementById(info);
    msg.classList.remove('info');
    msg.classList.add('display-info');

    switch (input) {
        case 1: msg.innerHTML = "Si prega di selezionare uno dei titoli predefiniti";
            break;
        case 2: msg.innerHTML = "Si prega di selezionare una delle date predefinite";
            break;
        case 3: msg.innerHTML = "Si prega di inserire il nome autore evitando di mettere numeri e caratteri speciali. Nel caso di inserimento di più nomi vanno separati da una virgola. Si invita particolare attenzione che il numero dei nomi inseriti corrispondano al numero di cognomi inseriti";
            break;
        case 4: msg.innerHTML = "Si prega di inserire il cognome autore evitando di mettere numeri e caratteri speciali. Nel caso di inserimento di più cognomi vanno separati da una virgola. Si invita particolare attenzione che il numero dei nomi inseriti corrispondano al numero di cognomi inseriti";
            break;
        case 5: msg.innerHTML = "Si prega di inserire una recensione compresa tra 0 (minimo) e 10 (massimo). Sono accettati solo valori interi";
            break;
        case 6: msg.innerHTML = "Si prega di inserire il titolo del libro evitando caratteri speciali e numeri"
            break;
        default: msg.innerHTML = "Errore";
    }
}

function PopolaSelectAnno(menu_tendina) {
    const select = document.getElementById(menu_tendina);
    const inizio = 2026;
    const fine = 1000;

    select.options.length = 1;
    for (var i = inizio; i >= fine; i--) {
        var selezione = document.createElement('option');
        selezione.value = i;
        selezione.innerHTML = i;
        select.appendChild(selezione);
    }
}

function Reset() {
    const input = document.querySelectorAll('.input');
    input.forEach(input => input.value = '');

    const input_anno = document.querySelectorAll('.input_anno');
    input_anno.forEach(input_anno => {
        input_anno.selectedIndex = 0;
        input_anno.value = '';
    });

    const input_titolo = document.querySelectorAll('.input_titolo');
    input_titolo.forEach(input_titolo => {
        input_titolo.selectedIndex = 0;
        input_titolo.value = '';
    });

    const info = document.querySelectorAll('.display-info');
    info.forEach(info => info.classList.remove('display-info'));
    info.forEach(info => info.classList.add('info'));

    const result = document.querySelectorAll('.result');
    result.forEach(result => result.innerHTML = "Attesa inserimento dei dati");

    const text = document.querySelectorAll('.testo-evidenziato');
    text.forEach(text => text.classList.remove('testo-evidenziato'));
    text.forEach(text => text.classList.add('testo'));

    const tabella1 = document.querySelectorAll('.table_elencolibri');
    tabella1.forEach(tabella1 => tabella1.style.display = "none")

    const tabella2 = document.querySelectorAll('.table_elencolibri2')
    tabella2.forEach(tabella2 => tabella2.style.display = "none")
}

function PopolaSelectTitolo(titolo) {
    var select = document.getElementById(titolo);

    fetch('/Home/PopolaTitoli', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //invio il valore che mi interessa
        body: "titolo=" + encodeURIComponent(select.value)
    })
        .then(response => response.json()) //gestisco la risposta del server
        .then(data => {
            //stampo un messagio per informare l'utente dell'esito
            if (data.success) {
                select.options.length = 1;
                for (var i = 0; i < data.data.length; i++) {
                    var infoStringa = data.data[i]; // Estrae il titolo (stringa)
                    var selezione = document.createElement('option');
                    selezione.value = infoStringa;
                    selezione.innerHTML = infoStringa;
                    select.appendChild(selezione);
                }
            } else {
                alert("Errore: " + data.message);
            }
        })
        .catch(error => { //"catturo" un eventuale errore e lo stampo a video
            console.error('Errore:', error);
            alert("Errore critico di connessione al server");
        });
}

//funzione per l'inserimento di un libro
function InserisciLibro(titolo, anno_pub, nautore, cnautore, risultati) {
    //stampo i valori contenuti negli input in console
    console.log("bottone cliccato, sono su InserisciLibro");
    console.log(titolo);
    console.log(anno_pub);
    console.log(nautore);
    console.log(cnautore);
    console.log(risultati);

    //dichiaro e inizializzo le variabili con i relativi valori
    var title = document.getElementById(titolo);
    var anno = document.getElementById(anno_pub);
    var nameauthor = document.getElementById(nautore);
    var surnameauthor = document.getElementById(cnautore);
    var result = document.getElementById(risultati);
    var is_errore = false;

    //serie di controlli per verificare se i dati sono idonei
    if (!isNaN(title.value) || title.value === "") {
        alert("Errore nell'inserimento del titolo");
        is_errore = true;
    }
    if (anno.value === "" || anno.value === "Seleziona...") {
        alert("Errore nell'inserimento dell'anno di pubblicazione");
        is_errore = true;
    }
    if (!isNaN(nameauthor.value) || nameauthor.value === "") {
        alert("Errore nell'inserimento del nome autore");
        is_errore = true;
    }
    if (!isNaN(surnameauthor.value) || surnameauthor.value === "") {
        alert("Errore nell'inserimento del cognome autore");
        is_errore = true;
    }

    //faccio lo split per ottenere una lista di nomi autore, tolgo gli spazi prima e dopo il valore inserito e prendo i valori che non sono vuoti
    var listaNomi = nameauthor.value.split(',')
        .map(n => n.trim())
        .filter(n => n !== "");

    //faccio lo split per ottenere una lista di nomi autore, tolgo gli spazi e prendo i valori che non sono vuoti
    var listaCognomi = surnameauthor.value.split(',')
        .map(c => c.trim())
        .filter(c => c !== "");

    //controllo se ciascun a ciascun nome è associato un cognome
    if (listaNomi.length !== listaCognomi.length) {
        alert("Il numero di nomi non corrisponde al numero di cognomi");
        is_errore = true;
    }

    //controllo che non vengano inseriti più di 5 autori
    if (listaNomi.length > 5) {
        alert("Errore: Puoi inserire al massimo 5 autori.");
        is_errore = true;
    }

    //ricostruisco la stringa con i valori "puliti"
    var nomi = listaNomi.join(',');
    var cognomi = listaCognomi.join(',');

    //blocco il codice in caso di errore
    if (is_errore == true) {
        return;
    }

    //stampo a video le informazioni inserite
    result.innerHTML = "Titolo: " + title.value + "     |Anno: " + anno.value + "     |NomeAutore: " + nameauthor.value + "     |CognomeAutore: " + surnameauthor.value;

    //chiamata POST al server e gli specifico la funzione da eseguire
    fetch('/Home/InserisciNuovoLibro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //invio i 4 valori che mi interessano
        body: "titolo=" + encodeURIComponent(title.value) +
            "&anno=" + encodeURIComponent(anno.value) +
            "&nome=" + encodeURIComponent(nomi) +
            "&cognome=" + encodeURIComponent(cognomi)
    })
        .then(response => response.json()) //gestisco la risposta del server
        .then(data => {
            //stampo un messagio per informare l'utente dell'esito
            if (data.success) {
                title.innerHTML = "";
                nameauthor.innerHTML = "";
                surnameauthor.innerHTML = "";
                anno.selectedIndex = 0;
                
                alert("Ottimo " + data.message);
            } else {
                alert("Errore: " + data.message);
            }
        })
        .catch(error => { //"catturo" un eventuale errore e lo stampo a video
            console.error('Errore:', error);
            alert("Errore critico di connessione al server");
        });
}
//funzione per l'inserimento di una recensione
function InserisciRecensione(titolo, recensione, risultati) {
    //stampo i valori contenuti negli input in console
    console.log("bottone cliccato, sono su InserisciRecensione");
    console.log(titolo);
    console.log(recensione);
    console.log(risultati);

    //dichiaro e inizializzo le variabili con i relativi valori
    var title = document.getElementById(titolo);
    var review = document.getElementById(recensione);
    var result = document.getElementById(risultati);
    var is_errore = false;
    var valoreNumerico = Number(review.value);

    //serie di controlli per verificare se i dati sono idonei
    if (!isNaN(title.value) || title.value === "Seleziona...") {
        alert("Errore nell'inserimento del titolo");
        is_errore = true;
    }
    if (valoreNumerico < 0 || valoreNumerico > 10 || review.value === "" || valoreNumerico % 1 !== 0) {
        alert("Errore nell'inserimento della recensione");
        is_errore = true;
    }

    //blocco il codice in caso di errore
    if (is_errore == true) {
        return;
    }

    //stampo a video le informazioni inserite
    result.innerHTML = "Titolo: " + title.value + "     |Recensione: " + review.value;

    //chiamata POST al server e gli specifico la funzione da eseguire
    fetch('/Home/InserisciNuovaRecensione', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //invio i 4 valori che mi interessano
        body: "titolo=" + encodeURIComponent(title.value) +
            "&punteggio=" + encodeURIComponent(review.value)
    })
        .then(response => response.json())  //gestisco la risposta del server
        .then(res => {
            if (res.success) {
                title.selectedIndex = 0;
                review.innerText = "";
                //stampo un messagio per informare l'utente dell'esito
                alert("Ottimo " + res.message);
            } else {
                alert("Errore: " + res.message);
            }
        })
        .catch(error => { //"catturo" un eventuale errore e lo stampo a video
            console.error('Errore:', error);
            alert("Errore critico di connessione al server");
        });
}
//funzione di ricerca dei libri in un determinato anno
function ElencoLibri(anno_pub, risultati, tabella_body, tabella) {
    //stampo i valori contenuti negli input in console
    console.log("bottone cliccato, sono su ElencoLibri");
    console.log(anno_pub);

    //dichiaro e inizializzo le variabili con i relativi valori
    var year = document.getElementById(anno_pub);
    var anno = year.value;
    var result = document.getElementById(risultati);
    var table_body = document.getElementById(tabella_body);
    var table = document.getElementById(tabella);
    var is_errore = false;

    //serie di controlli per verificare se i dati sono idonei
    if (anno === "" || anno === "Seleziona...") {
        alert("Errore nell'inserimento dell'anno di pubblicazione");
        is_errore = true;
    }

    //blocco il codice in caso di errore
    if (is_errore == true) {
        return;
    }

    //chiamata POST al server e gli specifico la funzione da eseguire
    fetch('/Home/VisualizzaAutoriDaAnno', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //invio il valore che mi interessa
        body: "anno=" + encodeURIComponent(anno)
    })
        .then(response => response.json())  //gestisco la risposta del server
        .then(res => {
            if (res.success) {
                year.selectedIndex = 0;

                if (res.data.length === 0) {
                    result.style.display = "block";
                    result.innerHTML = "Nessun dato trovato per l'anno selezionato.";
                    return;
                }

                result.style.display = "none";
                table.style.display = "table";
                table_body.innerHTML = "";

                for (var i = 0; i < res.data.length; i++) {
                    var rigaTesto = res.data[i];
                    var colonne = rigaTesto.split('|');
                    var row = table_body.insertRow();

                    for (var j = 0; j < colonne.length; j++) {
                        var cell = row.insertCell();

                        cell.innerHTML = colonne[j];
                    }
                }
            } else {
                alert("Errore: " + res.message);
            }
        })
        .catch(error => { //"catturo" un eventuale errore e lo stampo a video
            console.error('Errore:', error);
            alert("Errore critico di connessione al server");
        });
}
//funzione che visualizza libro e autore
function ElencoAutori(tabella) {
    //stampo i valori per capire se sono presenti errori
    console.log("bottone cliccato, sono su ElencoAutori");
    console.log(tabella);

    //dichiaro e inizializzo le variabili con i relativi valori
    var table = document.getElementById(tabella);

    //chiamata GET al server e gli specifico la funzione da eseguire
    fetch('/Home/VisualizzaTuttiAutori')
        .then(response => response.json())  //gestisco la risposta del server
        .then(res => {
            if (res.success) {
                table.innerHTML = "";

                for (var i = 0; i < res.data.length; i++) {
                    var rigaTesto = res.data[i];
                    var colonne = rigaTesto.split('|');
                    var row = table.insertRow();

                    for (var j = 0; j < colonne.length; j++) {
                        var cell = row.insertCell();

                        cell.innerHTML = colonne[j];
                    }
                }
            } else {
                alert("Errore: " + res.message);
            }
        })
        .catch(err => console.error("Errore fetch:", err)); //"catturo" un eventuale errore e lo stampo a video
}
//funzione che stampa le recensioni che sono > rispetto all'input
function ElencoRecensioni(recensione, risultati, tabella_body, tabella) {
    //stampo i valori contenuti negli input in console
    console.log("bottone cliccato, sono su ElencoRecensioni");
    console.log(recensione);
    console.log(risultati);

    //dichiaro e inizializzo le variabili con i relativi valori
    var table_body = document.getElementById(tabella_body);
    var table = document.getElementById(tabella);
    var review = document.getElementById(recensione);
    var result = document.getElementById(risultati);
    var valoreNumerico = Number(review.value);
    var is_errore = false;

    //serie di controlli per verificare se i dati sono idonei
    if (valoreNumerico < 0 || valoreNumerico > 10 || review.value === "" || valoreNumerico % 1 !== 0) {
        alert("Errore nell'inserimento della recensione");
        is_errore = true;
    }

    //blocco il codice in caso di errore
    if (is_errore == true) {
        return;
    }

    //chiamata POST al server e gli specifico la funzione da eseguire
    fetch('/Home/VisualizzaTutteRecensioni', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        //invio il valore che mi interessa
        body: "punteggio=" + encodeURIComponent(review.value)
    })
        .then(response => response.json())  //gestisco la risposta del server
        .then(res => {
            review.innerHTML = "";

            if (res.success) {
                if (res.data.length === 0) {
                    result.style.display = "block";
                    result.innerHTML = "Nessun dato trovato per l'anno selezionato.";
                    return;
                }

                result.style.display = "none";
                table.style.display = "table";
                table_body.innerHTML = "";

                for (var i = 0; i < res.data.length; i++) {
                    var rigaTesto = res.data[i];
                    var colonne = rigaTesto.split('|');
                    var row = table_body.insertRow();

                    for (var j = 0; j < colonne.length; j++) {
                        var cell = row.insertCell();

                        cell.innerHTML = colonne[j];
                    }
                }
            } else {
                alert("Errore: " + res.message);
            }
        })
        .catch(err => console.error("Errore fetch:", err)); //"catturo" un eventuale errore e lo stampo a video
}