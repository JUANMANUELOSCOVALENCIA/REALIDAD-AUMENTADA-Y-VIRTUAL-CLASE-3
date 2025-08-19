// variables
let counter = 0;

// DOM
document.addEventListener('DOMContentLoaded', () => {
    const robot = document.getElementById('robot');
    const marker = document.getElementById('marker');
    const counterDispley = document.getElementById('counter');
    const actionBtn = document.getElementById('actionBtn');

    // Contador cuando aparece el marcador
    marker.addEventListener('markerFound', () => {
       counter++;
       counterDispley.textContent = counter;
    });

    marker.addEventListener('markerLost', () => {
        console.log('marcador perdido');
    });

    // Botón para animación salto + giro
    actionBtn.addEventListener('click', () => {
        // Reiniciar posición
        robot.setAttribute('position', '0 0 0');
        // Reiniciar rotación
        robot.setAttribute('rotation', '0 0 0');
    
        // Animación salto
        robot.removeAttribute('animation__jump');
        robot.setAttribute('animation__jump', {
            property: 'position',
            from: '0 0 0',
            to: '0 2 0',
            dur: 500,
            easing: 'easeOutQuad',
            dir: 'alternate',
            loop: 2
        });
    
        // Animación giro
        robot.removeAttribute('animation__flip');
        robot.setAttribute('animation__flip', {
            property: 'rotation',
            from: '0 0 0',
            to: '360 0 0',
            dur: 1000,
            easing: 'easeInOutQuad'
        });
    });
    
});

// Gestos táctiles (zoom/rotar)
AFRAME.registerComponent("gesture-handler", {
    init: function () {
        this.el.addEventListener("gesture-pinch-move", (e) => {
            let scale = this.el.getAttribute("scale");
            let factor = e.detail.scaleChange;
            this.el.setAttribute("scale", {
                x: scale.x * factor,
                y: scale.y * factor,
                z: scale.z * factor,
            });
        });

        this.el.addEventListener("gesture-rotate-move", (e) => {
            let rotation = this.el.getAttribute("rotation");
            this.el.setAttribute("rotation", {
                x: rotation.x,
                y: rotation.y + e.detail.angleChange,
                z: rotation.z,
            });
        });
    },
});
