
<%@ taglib prefix="c" uri="jakarta.tags.core"%>

<div class="customer-section">

	<h2>Employee Management</h2>
	<!-- Success Message -->
	<c:if test="${not empty successMessage}">
		<div class="alert alert-success">${successMessage}</div>
	</c:if>

	<!-- Error Message -->
	<c:if test="${not empty errorMessage}">
		<div class="alert alert-danger">${errorMessage}</div>
	</c:if>

	<!-- Add Employee Form -->
	<h3>Add New Employee</h3>

	<form action="${pageContext.request.contextPath}/admin/employee/save"
		method="post" class="customer-form">

		<div class="form-group">
			<label>First Name</label> <input type="text" name="firstName"
				required>
		</div>

		<div class="form-group">
			<label>Middle Name</label> <input type="text" name="middleName">
		</div>

		<div class="form-group">
			<label>Last Name</label> <input type="text" name="lastName" required>
		</div>

		<div class="form-group">
			<label>Phone Number 1</label> <input type="text" name="phone1"
				required>
		</div>

		<div class="form-group">
			<label>Phone Number 2</label> <input type="text" name="phone2">
		</div>

		<div class="form-group">
			<label>Email ID</label> <input type="email" name="emailId" required>
		</div>

		<div class="form-group">
			<label>Date Of Birth</label> <input type="date" name="dateOfBirth"
				required>
		</div>

		<div class="form-group">
			<label>Gender</label> <select name="gender" required>
				<option value="">Select Gender</option>
				<option value="Male">Male</option>
				<option value="Female">Female</option>
				<option value="Other">Other</option>
			</select>
		</div>

		<!-- Login Dropdown -->
		<div class="form-group">
			<label>Login Account</label> <select name="loginId" required>
				<option value="">Select Login</option>

				<c:forEach items="${loginList}" var="login">
					<option value="${login.loginId}">${login.username} -
						${login.loginType}</option>
				</c:forEach>

			</select>
		</div>

		<!-- Department Dropdown -->
		<div class="form-group">
			<label>Department</label> <select name="departmentId" required>
				<option value="">Select Department</option>

				<c:forEach items="${departmentList}" var="department">
					<option value="${department.departmentId}">
						${department.departmentName}</option>
				</c:forEach>

			</select>
		</div>

		<div class="full-width">
			<button type="submit" class="save-btn">Save Employee</button>
		</div>

	</form>

	<!-- Employee Records -->
	<h3>Employee Records</h3>

	<table>
		<thead>
			<tr>
				<th>ID</th>
				<th>First Name</th>
				<th>Last Name</th>
				<th>Phone</th>
				<th>Email</th>
				<th>Gender</th>
				<th>Login</th>
				<th>Department</th>
				<th>Action</th>
			</tr>
		</thead>

		<tbody>

			<c:forEach items="${employees}" var="employee">

				<tr>
					<td>${employee.employeeId}</td>
					<td>${employee.firstName}</td>
					<td>${employee.lastName}</td>
					<td>${employee.phone1}</td>
					<td>${employee.emailId}</td>
					<td>${employee.gender}</td>
					<td>${employee.login.username}</td>
					<td>${employee.department.departmentName}</td>

					<td><a
						href="${pageContext.request.contextPath}/admin/employee/edit/${employee.employeeId}"
						class="edit-btn"> Edit </a> <a
						href="${pageContext.request.contextPath}/admin/employee/delete/${employee.employeeId}"
						class="delete-btn"
						onclick="return confirm('Are you sure you want to delete this employee?');">
							Delete </a></td>

				</tr>

			</c:forEach>

		</tbody>
	</table>

</div>
