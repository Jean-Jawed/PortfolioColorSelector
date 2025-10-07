// Gestion du changement de couleur de fond
document.addEventListener('DOMContentLoaded', function() {
    const colorButtons = document.querySelectorAll('.color-btn');
    const body = document.body;

    // Fonction pour déterminer si une couleur est claire ou foncée
    function isLightColor(color) {
        // Convertir hex en RGB
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        
        // Calculer la luminance
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        
        return luminance > 0.5;
    }

    // Fonction pour changer la couleur de fond et adapter le texte
    function changeBackgroundColor(color) {
        body.style.backgroundColor = color;
        
        // Adapter la couleur du texte en fonction du fond
        if (isLightColor(color)) {
            body.style.color = '#333333';
            updateBorderColors('rgba(0, 0, 0, 0.1)');
        } else {
            body.style.color = '#FFFFFF';
            updateBorderColors('rgba(255, 255, 255, 0.2)');
        }
        
        // Effet de flash subtil lors du changement
        body.style.transform = 'scale(1.002)';
        setTimeout(() => {
            body.style.transform = 'scale(1)';
        }, 100);
    }

    // Fonction pour mettre à jour les couleurs des bordures
    function updateBorderColors(borderColor) {
        const footer = document.querySelector('.footer');
        if (footer) {
            footer.style.borderTopColor = borderColor;
        }
    }

    // Ajouter un écouteur d'événement à chaque bouton
    colorButtons.forEach(button => {
        button.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            changeBackgroundColor(color);
            
            // Effet visuel sur le bouton cliqué
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });

        // Effet de prévisualisation au survol
        button.addEventListener('mouseenter', function() {
            const color = this.getAttribute('data-color');
            this.style.boxShadow = `0 0 15px ${color}, inset 1px 1px 0 rgba(255, 255, 255, 0.6), 2px 2px 3px rgba(0, 0, 0, 0.3)`;
        });

        button.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'inset 1px 1px 0 rgba(255, 255, 255, 0.6), 2px 2px 3px rgba(0, 0, 0, 0.3)';
        });
    });

    // Animation parallaxe légère sur les photos au mouvement de la souris
    const photoItems = document.querySelectorAll('.photo-item');
    
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        photoItems.forEach((item, index) => {
            const speed = (index + 1) * 2;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            
            item.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Animation d'apparition progressive des éléments au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les éléments qui peuvent apparaître au scroll
    const elementsToObserve = document.querySelectorAll('.photo-item, .footer');
    elementsToObserve.forEach(el => observer.observe(el));

    // Gestion du clic sur les photos pour un effet zoom
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            // Toggle de classe pour effet zoom
            this.classList.toggle('zoomed');
            
            // Si on ajoute la classe 'zoomed', appliquer un style temporaire
            if (this.classList.contains('zoomed')) {
                this.style.zIndex = '999';
                this.style.transform = 'scale(1.5)';
                
                // Retirer l'effet après 2 secondes
                setTimeout(() => {
                    this.classList.remove('zoomed');
                    this.style.zIndex = '';
                    this.style.transform = '';
                }, 2000);
            }
        });
    });

    // Effet de typing sur le titre (optionnel)
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        const originalText = mainTitle.textContent;
        let currentIndex = 0;
        
        // Décommenter pour activer l'effet typing
        /*
        mainTitle.textContent = '';
        
        function typeWriter() {
            if (currentIndex < originalText.length) {
                mainTitle.textContent += originalText.charAt(currentIndex);
                currentIndex++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 800);
        */
    }

    // Sauvegarde de la couleur choisie dans le stockage local (optionnel)
    // Note: localStorage n'est pas disponible dans les artifacts Claude
    // Cette fonctionnalité serait à implémenter dans un environnement normal
    
    console.log('Portfolio Rola Khayyat - Chargement terminé');
});