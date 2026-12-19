
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>Edit Service Job Card</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

<div class="edit-page">

    <h2>Edit Service Job Card</h2>
    <p>Update the vehicle service information.</p>

    <form action="${pageContext.request.contextPath}/admin/serviceJobCard/update"
          method="post" class="edit-form">

        <input type="hidden" name="serviceId"
               value="${jobCard.serviceId}">

        <div class="form-group">
            <label>Service Start Date</label>

            <input type="date" name="serviceStartDate"
                   value="${jobCard.serviceStartDate}" required>
        </div>

        <div class="form-group">
            <label>Service End Date</label>

            <input type="date" name="serviceEndDate"
                   value="${jobCard.serviceEndDate}">
        </div>

        <div class="form-group">
            <label>Service Type</label>

            <select name="serviceType" required>

                <option value="General Service"
                    ${jobCard.serviceType == 'General Service' ? 'selected' : ''}>
                    General Service
                </option>

                <option value="Oil Change"
                    ${jobCard.serviceType == 'Oil Change' ? 'selected' : ''}>
                    Oil Change
                </option>

                <option value="Repair"
                    ${jobCard.serviceType == 'Repair' ? 'selected' : ''}>
                    Repair
                </option>

                <option value="Brake Service"
                    ${jobCard.serviceType == 'Brake Service' ? 'selected' : ''}>
                    Brake Service
                </option>

                <option value="Other"
                    ${jobCard.serviceType == 'Other' ? 'selected' : ''}>
                    Other
                </option>

            </select>
        </div>

        <div class="form-group">
            <label>Select Vehicle</label>

            <select name="vehicleId" required>

                <c:forEach items="${vehicles}" var="vehicle">

                    <option value="${vehicle.vehicleId}"
                        ${jobCard.vehicle.vehicleId == vehicle.vehicleId ? 'selected' : ''}>

                        ${vehicle.vehicleNumber} - ${vehicle.vehicleType}

                    </option>

                </c:forEach>

            </select>
        </div>


        <!-- NEW: Assign Employee -->

        <div class="form-group">

            <label>Assign Employee</label>

            <select name="employeeId" required>

                <option value="">Select Employee</option>

                <c:forEach items="${employeeList}" var="employee">

                    <option value="${employee.employeeId}"
                        ${jobCard.employee.employeeId == employee.employeeId ? 'selected' : ''}>

                        ${employee.firstName}
                        ${employee.lastName}

                    </option>

                </c:forEach>

            </select>

        </div>


        <div class="form-group full-width">

            <label>Service Description</label>

            <textarea name="serviceDescription"
                      rows="4"
                      required>${jobCard.serviceDescription}</textarea>

        </div>

        <div class="form-group full-width">

            <button type="submit">
                Update Service Job Card
            </button>

        </div>

    </form>

    <a href="${pageContext.request.contextPath}/adminDashboard?section=serviceJobCards"
       class="back-link">

        ← Back to Service Job Cards

    </a>

</div>

</body>
</html>
