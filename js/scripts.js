 // Variables para el modal de producto
    let currentProductImages = [];
    let currentImageIndex = 0;

    // Función para abrir el modal del producto
    function openProductModal(title, price, description, images) {
      document.getElementById('productTitle').textContent = title;
      document.getElementById('productPrice').textContent = price;
      document.getElementById('productDescription').textContent = description;
      document.getElementById('priceInButton').textContent = price;
      
      currentProductImages = images;
      currentImageIndex = 0;
      
      const productImage = document.getElementById('productImage');
      productImage.src = currentProductImages[currentImageIndex];
      productImage.alt = title;
      
      const modal = document.getElementById('productModal');
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
      
      // Añadir clase show después de un pequeño delay para la animación
      setTimeout(() => {
        modal.classList.add('show');
      }, 10);
    }

    // Función para cerrar el modal del producto
    function closeProductModal() {
      const modal = document.getElementById('productModal');
      modal.classList.remove('show');
      
      // Esperar a que termine la animación antes de ocultar
      setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaurar scroll
      }, 300);
    }

    // Función para cambiar a la imagen anterior
    function prevImage() {
      if (currentProductImages.length > 1) {
        currentImageIndex = (currentImageIndex - 1 + currentProductImages.length) % currentProductImages.length;
        document.getElementById('productImage').src = currentProductImages[currentImageIndex];
      }
    }

    // Función para cambiar a la siguiente imagen
    function nextImage() {
      if (currentProductImages.length > 1) {
        currentImageIndex = (currentImageIndex + 1) % currentProductImages.length;
        document.getElementById('productImage').src = currentProductImages[currentImageIndex];
      }
    }

    // Cerrar modal al hacer clic fuera del contenido
    window.onclick = function(event) {
      const modal = document.getElementById('productModal');
      if (event.target === modal) {
        closeProductModal();
      }
    }

    // Cerrar modal con la tecla Escape
    document.onkeydown = function(event) {
      if (event.key === 'Escape') {
        closeProductModal();
      }
    }

    // Countdown timer for promotions
    document.addEventListener('DOMContentLoaded', function() {
      const countdownElements = document.querySelectorAll('.countdown');
      
      countdownElements.forEach(element => {
        // Obtener el tiempo inicial del texto (formato: "Termina en: HH:MM:SS")
        let timeText = element.textContent;
        let timeMatch = timeText.match(/(\d+):(\d+):(\d+)/);
        
        if (timeMatch) {
          let hours = parseInt(timeMatch[1]);
          let minutes = parseInt(timeMatch[2]);
          let seconds = parseInt(timeMatch[3]);
          let timeLeft = hours * 3600 + minutes * 60 + seconds;
          
          const updateCountdown = () => {
            const hours = Math.floor(timeLeft / 3600);
            const minutes = Math.floor((timeLeft % 3600) / 60);
            const seconds = timeLeft % 60;
            
            element.textContent = `Termina en: ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeLeft <= 0) {
              clearInterval(interval);
              element.textContent = "¡Oferta finalizada!";
              element.style.backgroundColor = "#6c757d";
              element.style.width = "auto";
              element.style.borderRadius = "20px";
            }
            
            timeLeft--;
          };
          
          updateCountdown(); // Llamar inmediatamente para mostrar el primer valor
          const interval = setInterval(updateCountdown, 1000);
        }
      });

      // Smooth scrolling for anchor links RECIEN COMENTADO
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          const targetElement = document.querySelector(targetId);
          
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: 'smooth'
            });
            
            // Cerrar el menú colapsado en móviles
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
              document.querySelector('.navbar-toggler').click();
            }
          }
        });
      });












      // Add shadow to navbar on scroll
      window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
          navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
          navbar.style.boxShadow = 'none';
        }
      });

      // Animación para las cards al hacer scroll
      const specialCards = document.querySelectorAll('.card-special');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
          }
        });
      }, { threshold: 0.1 });

      specialCards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
      });
    });
