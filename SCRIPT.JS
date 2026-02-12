document.addEventListener('DOMContentLoaded', () => {

    /* --- EXTRA FACOLTATIVI --- */

    // 1. Rimuovere automaticamente il link "twitter" nella sezione "Altro"
    const linksAltro = document.querySelectorAll('aside a');
    linksAltro.forEach(link => {
        if (link.textContent.toLowerCase() === 'twitter') {
            link.parentElement.remove();
        }
    });

    // 2. Rimuovere il padre dal DOM cliccando su "Continua a leggere"
    const continueLinks = document.querySelectorAll('a');
    continueLinks.forEach(link => {
        if (link.textContent.includes("Continua a leggere")) {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                // Rimuove l'intero post o il jumbotron
                this.closest('.blog-post, .jumbotron').remove();
            });
        }
    });

    // 3. Alert col nome dell'autore al passaggio del mouse
    const authors = document.querySelectorAll('.blog-post-meta a');
    authors.forEach(author => {
        author.addEventListener('mouseover', function() {
            alert(`L'autore è: ${this.textContent}`);
        });
    });

});