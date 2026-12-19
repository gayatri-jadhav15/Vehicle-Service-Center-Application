<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Edit Admin | AutoCare</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

    <div class="edit-page">

        <h2>Edit Admin Details</h2>

        <p>Update administrator information below.</p>

        <form action="${pageContext.request.contextPath}/admin/admin/update"
              method="post" class="edit-form">

            <!-- Hidden Admin ID -->

            <input type="hidden" name="adminId"
                   value="${admin.adminId}">

            <div class="form-group">
                <label>First Name</label>
                <input type="text" name="firstName"
                       value="${admin.firstName}" required>
            </div>

            <div class="form-group">
                <label>Middle Name</label>
                <input type="text" name="middleName"
                       value="${admin.middleName}">
            </div>

            <div class="form-group">
                <label>Last Name</label>
                <input type="text" name="lastName"
                       value="${admin.lastName}" required>
            </div>

            <div class="form-group">
                <label>Phone Number 1</label>
                <input type="text" name="phone1"
                       value="${admin.phone1}" required>
            </div>

            <div class="form-group">
                <label>Phone Number 2</label>
                <input type="text" name="phone2"
                       value="${admin.phone2}">
            </div>

            <div class="form-group">
                <label>Email ID</label>
                <input type="email" name="email"
                       value="${admin.email}" required>
            </div>

            <div class="form-group">
                <label>Date Of Birth</label>
                <input type="date" name="dob"
                       value="${admin.dob}" required>
            </div>

            <div class="form-group">
                <label>Gender</label>

                <select name="gender" required>
                    <option value="Male"
                        ${admin.gender == 'Male' ? 'selected' : ''}>
                        Male
                    </option>

                    <option value="Female"
                        ${admin.gender == 'Female' ? 'selected' : ''}>
                        Female
                    </option>

                    <option value="Other"
                        ${admin.gender == 'Other' ? 'selected' : ''}>
                        Other
                    </option>
                </select>
            </div>

            <!-- Login Account -->

            <div class="form-group full-width">
                <label>Login Account</label>

                <select name="loginId" required>

                    <c:forEach items="${loginList}" var="login">

                        <c:if test="${login.loginType eq 'Admin' or login.loginType eq 'admin'}">

                            <option value="${login.loginId}"
                                ${admin.login.loginId == login.loginId ? 'selected' : ''}>

                                ${login.username}

                            </option>

                        </c:if>

                    </c:forEach>

                </select>
            </div>

            <div class="full-width">

                <button type="submit">
                    Update Admin
                </button>

            </div>

        </form>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=admins"
           class="back-link">
            ← Back to Admin Management
        </a>

    </div>

</body>
</html>
