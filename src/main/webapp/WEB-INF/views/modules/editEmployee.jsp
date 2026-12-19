
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Edit Employee</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

<div class="edit-page">

    <h2>Edit Employee Details</h2>

    <form action="${pageContext.request.contextPath}/admin/employee/update"
          method="post" class="edit-form">

        <input type="hidden" name="employeeId"
               value="${employee.employeeId}">

        <div class="form-group">
            <label>First Name</label>
            <input type="text" name="firstName"
                   value="${employee.firstName}" required>
        </div>

        <div class="form-group">
            <label>Middle Name</label>
            <input type="text" name="middleName"
                   value="${employee.middleName}">
        </div>

        <div class="form-group">
            <label>Last Name</label>
            <input type="text" name="lastName"
                   value="${employee.lastName}" required>
        </div>

        <div class="form-group">
            <label>Phone 1</label>
            <input type="text" name="phone1"
                   value="${employee.phone1}" required>
        </div>

        <div class="form-group">
            <label>Phone 2</label>
            <input type="text" name="phone2"
                   value="${employee.phone2}">
        </div>

        <div class="form-group">
            <label>Email</label>
            <input type="email" name="emailId"
                   value="${employee.emailId}" required>
        </div>

        <div class="form-group">
            <label>Date Of Birth</label>
            <input type="date" name="dateOfBirth"
                   value="${employee.dateOfBirth}" required>
        </div>

        <div class="form-group">
            <label>Gender</label>
            <select name="gender" required>
                <option value="Male"
                    ${employee.gender == 'Male' ? 'selected' : ''}>Male</option>
                <option value="Female"
                    ${employee.gender == 'Female' ? 'selected' : ''}>Female</option>
                <option value="Other"
                    ${employee.gender == 'Other' ? 'selected' : ''}>Other</option>
            </select>
        </div>

        <div class="form-group">
            <label>Login Account</label>
            <select name="loginId" required>
                <c:forEach items="${loginList}" var="login">
                    <option value="${login.loginId}"
                        ${employee.login.loginId == login.loginId ? 'selected' : ''}>
                        ${login.username} - ${login.loginType}
                    </option>
                </c:forEach>
            </select>
        </div>

        <div class="form-group">
            <label>Department</label>
            <select name="departmentId" required>
                <c:forEach items="${departmentList}" var="department">
                    <option value="${department.departmentId}"
                        ${employee.department.departmentId == department.departmentId ? 'selected' : ''}>
                        ${department.departmentName}
                    </option>
                </c:forEach>
            </select>
        </div>

        <div class="full-width">
            <button type="submit" class="save-btn">
                Update Employee
            </button>

            <a href="${pageContext.request.contextPath}/adminDashboard?section=employees">
                Cancel
            </a>
        </div>

    </form>

</div>

</body>
</html>
