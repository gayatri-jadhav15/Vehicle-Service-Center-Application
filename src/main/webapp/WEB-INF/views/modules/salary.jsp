
<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<div class="customer-section">

    <h2>Salary Management</h2>

    <!-- Add Salary Form -->
    <div class="customer-form">

        <h3>Add Employee Salary</h3>

        <form action="${pageContext.request.contextPath}/admin/salary/save"
              method="post">

            <div class="form-group">
                <label>Select Employee</label>

                <select name="employeeId" required>
                    <option value="">-- Select Employee --</option>

                    <c:forEach items="${employeeList}" var="employee">
                        <option value="${employee.employeeId}">
                            ${employee.firstName} ${employee.lastName}
                        </option>
                    </c:forEach>
                </select>
            </div>

            <div class="form-group">
                <label>Basic Salary</label>
                <input type="number" step="0.01"
                       name="basicSalary" required>
            </div>

            <div class="form-group">
                <label>HRA</label>
                <input type="number" step="0.01" name="hra" value="0">
            </div>

            <div class="form-group">
                <label>Travel Allowance</label>
                <input type="number" step="0.01"
                       name="travelAllowance" value="0">
            </div>

            <div class="form-group">
                <label>Daily Allowance</label>
                <input type="number" step="0.01"
                       name="dailyAllowance" value="0">
            </div>

            <div class="form-group">
                <label>Overtime</label>
                <input type="number" step="0.01" name="overtime" value="0">
            </div>

            <div class="form-group">
                <label>Bonus</label>
                <input type="number" step="0.01" name="bonus" value="0">
            </div>

            <div class="form-group">
                <label>Professional Tax</label>
                <input type="number" step="0.01"
                       name="professionalTax" value="0">
            </div>

            <div class="form-group">
                <label>Provident Fund</label>
                <input type="number" step="0.01"
                       name="providentFund" value="0">
            </div>

            <div class="form-group">
                <label>Gross Salary</label>
                <input type="number" step="0.01"
                       name="grossSalary" required>
            </div>

            <div class="form-group">
                <label>Net Salary</label>
                <input type="number" step="0.01"
                       name="netSalary" required>
            </div>

            <div class="form-group">
                <label>Salary Credited Date</label>
                <input type="date" name="salaryCreditedDate" required>
            </div>

            <button type="submit" class="save-btn">
                Save Salary
            </button>

        </form>
    </div>

    <!-- Salary Records Table -->
    <h3>Salary Records</h3>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Basic Salary</th>
                <th>Gross Salary</th>
                <th>Net Salary</th>
                <th>Credited Date</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>
            <c:forEach items="${salaries}" var="salary">
                <tr>
                    <td>${salary.salaryId}</td>
                    <td>${salary.employee.firstName}
                        ${salary.employee.lastName}</td>
                    <td>${salary.basicSalary}</td>
                    <td>${salary.grossSalary}</td>
                    <td>${salary.netSalary}</td>
                    <td>${salary.salaryCreditedDate}</td>
                    
                    <td>
                        <a href="${pageContext.request.contextPath}/admin/salary/edit/${salary.salaryId}"
                           class="edit-btn">
                              Edit
                        </a>

                        <a href="${pageContext.request.contextPath}/admin/salary/delete/${salary.salaryId}"
                           class="delete-btn"
                           onclick="return confirm('Are you sure you want to delete this salary record?');">
                                  Delete
                        </a>
                   </td>
                    
                </tr>
            </c:forEach>
        </tbody>
    </table>

</div>
