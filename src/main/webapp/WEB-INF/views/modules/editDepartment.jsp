
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Edit Department | AutoCare</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

<div class="edit-page">

    <h2>Update Department Details</h2>

    <p>Update the department information.</p>

    <form class="edit-form"
          action="${pageContext.request.contextPath}/admin/department/update"
          method="post">

        <input type="hidden"
               name="departmentId"
               value="${department.departmentId}">

        <div class="form-group">
            <label>Department Name</label>

            <input type="text"
                   name="departmentName"
                   value="${department.departmentName}"
                   placeholder="Enter Department Name"
                   required>
        </div>

        <div class="form-group full-width">
            <button type="submit">Update Department</button>
        </div>

    </form>

    <a class="back-link"
       href="${pageContext.request.contextPath}/adminDashboard?section=departments">
        &#8592; Back to Department Management
    </a>

</div>

</body>
</html>
