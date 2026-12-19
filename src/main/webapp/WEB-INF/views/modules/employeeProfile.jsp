
<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core"%>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>My Profile | AutoCare</title>

<link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

	<div class="employee-profile-page">

		<div class="profile-page-header">
			<h1>My Profile</h1>
			<p>View and manage your personal information.</p>
		</div>

		<div class="profile-main-card">

			<!-- Profile Photo Section -->
			<div class="profile-photo-section">

				<div class="profile-photo">

					<c:choose>
						<c:when test="${not empty employee.profileImage}">
							<img
								src="${pageContext.request.contextPath}/${employee.profileImage}"
								alt="Employee Profile Photo">
						</c:when>

						<c:otherwise>
							<div class="profile-photo-placeholder">
								<span>👤</span>
							</div>
						</c:otherwise>
					</c:choose>

				</div>

				<h2>${employee.firstName} ${employee.middleName}
					${employee.lastName}</h2>

				<p class="profile-role">${employee.department.departmentName}</p>

				<!-- Upload Profile Photo -->
				<form
					action="${pageContext.request.contextPath}/employee/profile/upload"
					method="post" enctype="multipart/form-data"
					class="profile-upload-form">

					<label for="profileImage" class="profile-upload-label">
						Change Profile Photo </label> <input type="file" id="profileImage"
						name="profileImage" accept="image/jpeg,image/png,image/webp"
						required>

					<button type="submit" class="profile-upload-btn">Upload
						Photo</button>

				</form>

				<!-- Success Message -->
				<c:if test="${not empty successMessage}">
					<p class="profile-success">${successMessage}</p>
				</c:if>

				<!-- Error Message -->
				<c:if test="${not empty errorMessage}">
					<p class="profile-error">${errorMessage}</p>
				</c:if>

			</div>

			<!-- Employee Information -->
			<div class="profile-details-section">

				<h2>Personal Information</h2>

				<div class="profile-info-grid">

					<div class="profile-info-item">
						<label>Employee ID</label>
						<p>${employee.employeeId}</p>
					</div>

					<div class="profile-info-item">
						<label>First Name</label>
						<p>${employee.firstName}</p>
					</div>

					<div class="profile-info-item">
						<label>Middle Name</label>
						<p>${employee.middleName}</p>
					</div>

					<div class="profile-info-item">
						<label>Last Name</label>
						<p>${employee.lastName}</p>
					</div>

					<div class="profile-info-item">
						<label>Email Address</label>
						<p>${employee.emailId}</p>
					</div>

					<div class="profile-info-item">
						<label>Phone Number</label>
						<p>${employee.phone1}</p>
					</div>

					<div class="profile-info-item">
						<label>Gender</label>
						<p>${employee.gender}</p>
					</div>

					<div class="profile-info-item">
						<label>Date of Birth</label>
						<p>${employee.dateOfBirth}</p>
					</div>

					<div class="profile-info-item">
						<label>Department</label>
						<p>${employee.department.departmentName}</p>
					</div>

				</div>

			</div>

		</div>

		<a href="${pageContext.request.contextPath}/employeeDashboard"
			class="profile-back-link"> ← Back to Dashboard </a>

	</div>

</body>
</html>
