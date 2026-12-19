
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Vehicle Service Center | Home</title>

<link rel="stylesheet"
href="${pageContext.request.contextPath}/css/style.css">

</head>
<body>

<nav class="navbar">

    <div class="logo">
        AUTO<span>CARE</span>
    </div>

    <div class="nav-links">
        <a href="${pageContext.request.contextPath}/">Home</a>
        <a href="#services">Services</a>
        <a href="${pageContext.request.contextPath}/login"
           class="login-btn">Login</a>
    </div>

</nav>

<section class="hero">

    <div class="hero-content">

        <div class="hero-tag">YOUR TRUSTED VEHICLE SERVICE PARTNER</div>

        <h1>
            Keeping Your Vehicle
            <span>Safe & Smooth.</span>
        </h1>

        <p>
            Welcome to AutoCare Vehicle Service Center.
            We provide reliable vehicle maintenance, professional
            repairs and quality service to keep you moving with confidence.
        </p>

        <a href="${pageContext.request.contextPath}/login"
           class="primary-btn">
            Get Started →
        </a>

    </div>

</section>

<section class="section" id="services">

    <div class="section-heading">

        <h2>Our Services</h2>

        <p>Quality care and reliable solutions for your vehicle.</p>

    </div>

    <div class="service-grid">

        <div class="service-card">
            <div class="service-icon">🚗</div>
            <h3>Car Service</h3>
            <p>Professional car maintenance and servicing for a smooth driving experience.</p>
        </div>

        <div class="service-card">
            <div class="service-icon">🏍️</div>
            <h3>Bike Service</h3>
            <p>Reliable two-wheeler maintenance and repair support.</p>
        </div>

        <div class="service-card">
            <div class="service-icon">🔧</div>
            <h3>Vehicle Repairs</h3>
            <p>Service management and repair support for your vehicle needs.</p>
        </div>

    </div>

</section>

<footer class="footer">
    © 2026 AutoCare Vehicle Service Center. All Rights Reserved.
</footer>

</body>
</html>
