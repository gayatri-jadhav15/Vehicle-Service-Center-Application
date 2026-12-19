<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>My Service Job Cards | AutoCare</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

<nav class="navbar">

    <div class="logo">AUTO<span>CARE</span></div>

    <div class="nav-links">
        <span>Employee Panel</span>

        <a href="${pageContext.request.contextPath}/logout"
           class="logout-btn">
            Logout
        </a>
    </div>

</nav>

<div class="edit-page">

    <h2>My Assigned Service Job Cards</h2>

    <p>View vehicle service jobs assigned to you.</p>

    <table>

        <thead>
            <tr>
                <th>Service ID</th>
                <th>Vehicle Number</th>
                <th>Customer Name</th>
                <th>Service Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Description</th>
            </tr>
        </thead>

        <tbody>

            <c:forEach items="${serviceJobCards}" var="jobCard">

                <tr>

                    <td>${jobCard.serviceId}</td>

                    <td>${jobCard.vehicle.vehicleNumber}</td>

                    <td>
                        ${jobCard.vehicle.customer.firstName}
                        ${jobCard.vehicle.customer.lastName}
                    </td>

                    <td>${jobCard.serviceType}</td>

                    <td>${jobCard.serviceStartDate}</td>

                    <td>${jobCard.serviceEndDate}</td>

                    <td>${jobCard.serviceDescription}</td>

                </tr>

            </c:forEach>

            <c:if test="${empty serviceJobCards}">
                <tr>
                    <td colspan="7">
                        No service job cards assigned to you yet.
                    </td>
                </tr>
            </c:if>

        </tbody>

    </table>

    <br>

    <a href="${pageContext.request.contextPath}/employeeDashboard"
       class="back-link">
        ← Back to Dashboard
    </a>

</div>

</body>
</html>
