
<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Employee Dashboard | AutoCare</title>

<link rel="stylesheet"
	href="${pageContext.request.contextPath}/css/style.css">

</head>
<body>

	<nav class="navbar">

		<div class="logo">
			AUTO<span>CARE</span>
		</div>

		<div class="nav-links">
			<span>Employee Panel</span> <a
				href="${pageContext.request.contextPath}/logout" class="logout-btn">Logout</a>
		</div>

	</nav>

	<div class="dashboard-layout">

		<aside class="sidebar">

			<h3>EMPLOYEE MENU</h3>

			<a href="${pageContext.request.contextPath}/employeeDashboard"
				class="side-link active">▣ Dashboard</a> <a
				href="${pageContext.request.contextPath}/employee/serviceJobCards"
				class="side-link"> 🔧 Service Job Card </a> <a
				href="${pageContext.request.contextPath}/employee/vehicleDetails"
				class="side-link"> 🚗 Vehicle Details </a> <a
				href="${pageContext.request.contextPath}/employee/customerDetails"
				class="side-link"> 👥 Customer Details </a> <a
				href="${pageContext.request.contextPath}/employee/myProfile"
				class="side-link"> 👤 My Profile </a>

		</aside>

		<main class="dashboard-content">

			<div class="dashboard-header">

				<div>
					<h1>Employee Dashboard</h1>
					<p>Welcome! Have a productive day at AutoCare.</p>
				</div>

				<div class="user-info">
					Employee: <strong>${sessionScope.username}</strong>
				</div>

			</div>

			<div class="stats-grid">

				<div class="stat-card">
					<small>Work Area</small>
					<h2>Service Jobs</h2>
				</div>

				<div class="stat-card">
					<small>Work Area</small>
					<h2>Vehicles</h2>
				</div>

				<div class="stat-card">
					<small>Work Area</small>
					<h2>Customers</h2>
				</div>

			</div>

			<h2 class="content-title" id="modules">Employee Workspace</h2>

			<div class="module-grid">

				<div class="module-card">
					<div class="module-icon">🔧</div>
					<h3>Service Job Cards</h3>
					<p>View and manage vehicle service job information.</p>
				</div>

				<div class="module-card">
					<div class="module-icon">🚗</div>
					<h3>Vehicle Details</h3>
					<p>View vehicle information related to service work.</p>
				</div>

				<div class="module-card">
					<div class="module-icon">👥</div>
					<h3>Customer Details</h3>
					<p>View customer information and contact details.</p>
				</div>

				<div class="module-card">
					<div class="module-icon">👤</div>
					<h3>My Profile</h3>
					<p>View your employee account information.</p>
				</div>

			</div>

		</main>

	</div>

</body>
</html>
