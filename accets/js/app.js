const colors = [
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
     '#8B5E3C', '#C2B280', '#A67B5B', '#D2B48C',
    '#6B8E23', '#9C7C38', '#BC8A5F', '#E3C9A8',
    '#556B2F', '#C19A6B', '#BDB76B', '#8F9779',
     '#BB8FCE', '#F8B4D9', '#A9DFBF', '#D7BDE2'
  ];
  

        let currentIndex = 0;

        const btn = document.querySelector('.changeBtn');


        function change() { 
            document.body.style.backgroundColor = colors[currentIndex];
        
            currentIndex = (currentIndex + 1) % colors.length;
        }
        btn.addEventListener('click', change);