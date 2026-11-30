/* General styling */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f8fc;
    color: #172033;
    line-height: 1.6;
}

/* Header */
header {
    background: #101c35;
    color: white;
    padding: 18px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

header h1 {
    color: #32d69a;
    font-size: 28px;
}

nav {
    display: flex;
    gap: 25px;
}

nav a {
    color: white;
    text-decoration: none;
    font-weight: bold;
}

nav a:hover {
    color: #32d69a;
}

/* Hero section */
.hero {
    background: linear-gradient(135deg, #101c35, #164c59);
    color: white;
    text-align: center;
    padding: 90px 20px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 15px;
}

.hero p {
    font-size: 18px;
    max-width: 700px;
    margin: auto;
}

/* Main sections */
section {
    padding: 55px 7%;
}

section h2 {
    text-align: center;
    font-size: 30px;
    margin-bottom: 25px;
    color: #101c35;
}

/* Cards */
.container,
.cards {
    display: flex;
    justify-content: center;
    gap: 25px;
    flex-wrap: wrap;
}

.card {
    background: white;
    padding: 28px;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.07);
    flex: 1 1 250px;
    max-width: 350px;
    text-align: center;
}

.card h3 {
    color: #159b70;
    margin-bottom: 12px;
}

/* Buttons */
button,
.btn {
    display: inline-block;
    background: #20bd88;
    color: white;
    padding: 12px 25px;
    border: none;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
    cursor: pointer;
    margin-top: 18px;
}

button:hover,
.btn:hover {
    background: #159b70;
}

/* Steps */
.steps {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

.step {
    background: white;
    padding: 22px;
    border-radius: 12px;
    flex: 1 1 200px;
    text-align: center;
}

/* Footer */
footer {
    background: #101c35;
    color: white;
    text-align: center;
    padding: 25px;
    margin-top: 30px;
}

/* Mobile responsive design */
@media (max-width: 600px) {
    header {
        flex-direction: column;
        gap: 15px;
    }

    nav {
        flex-wrap: wrap;
        justify-content: center;
        gap: 15px;
    }

    .hero {
        padding: 60px 18px;
    }

    .hero h1 {
        font-size: 30px;
    }

    section h2 {
        font-size: 25px;
    }
}
