document.getElementById('alertButton').addEventListener('click', function() {
    alert('Hello! You clicked the button! 🎉');
    console.log('Button clicked at:', new Date().toLocaleTimeString());
});

console.log('Script loaded successfully!');