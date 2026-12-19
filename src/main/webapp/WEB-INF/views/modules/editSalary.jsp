
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Edit Salary</title>
    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>
<body>

<div class="edit-page">

    <h2>Edit Employee Salary</h2>

    <form action="${pageContext.request.contextPath}/admin/salary/update"
          method="post" class="edit-form">

        <input type="hidden" name="salaryId"
               value="${salary.salaryId}">

        <div class="form-group">
            <label>Employee</label>
            <select name="employeeId" required>
                <c:forEach items="${employeeList}" var="employee">
                    <option value="${employee.employeeId}"
                        ${salary.employee.employeeId == employee.employeeId ? 'selected' : ''}>
                        ${employee.firstName} ${employee.lastName}
                    </option>
                </c:forEach>
            </select>
        </div>

        <div class="form-group">
            <label>Basic Salary</label>
            <input type="number" step="0.01" name="basicSalary"
                   value="${salary.basicSalary}" required>
        </div>

        <div class="form-group">
            <label>HRA</label>
            <input type="number" step="0.01" name="hra"
                   value="${salary.hra}">
        </div>

        <div class="form-group">
            <label>Travel Allowance</label>
            <input type="number" step="0.01" name="travelAllowance"
                   value="${salary.travelAllowance}">
        </div>

        <div class="form-group">
            <label>Daily Allowance</label>
            <input type="number" step="0.01" name="dailyAllowance"
                   value="${salary.dailyAllowance}">
        </div>

        <div class="form-group">
            <label>Overtime</label>
            <input type="number" step="0.01" name="overtime"
                   value="${salary.overtime}">
        </div>

        <div class="form-group">
            <label>Bonus</label>
            <input type="number" step="0.01" name="bonus"
                   value="${salary.bonus}">
        </div>

        <div class="form-group">
            <label>Professional Tax</label>
            <input type="number" step="0.01" name="professionalTax"
                   value="${salary.professionalTax}">
        </div>

        <div class="form-group">
            <label>Provident Fund</label>
            <input type="number" step="0.01" name="providentFund"
                   value="${salary.providentFund}">
        </div>

        <div class="form-group">
            <label>Gross Salary</label>
            <input type="number" step="0.01" name="grossSalary"
                   value="${salary.grossSalary}" required>
        </div>

        <div class="form-group">
            <label>Net Salary</label>
            <input type="number" step="0.01" name="netSalary"
                   value="${salary.netSalary}" required>
        </div>

        <div class="form-group">
            <label>Salary Credited Date</label>
            <input type="date" name="salaryCreditedDate"
                   value="${salary.salaryCreditedDate}" required>
        </div>

        <button type="submit" class="save-btn">
            Update Salary
        </button>

        <a href="${pageContext.request.contextPath}/adminDashboard?section=salaries">
            Cancel
        </a>

    </form>
</div>

</body>
</html>
