
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Edit Vehicle | AutoCare</title>

<link rel="stylesheet"
href="${pageContext.request.contextPath}/css/style.css">

</head>
<body>

<div class="edit-page">

    <h2>Update Vehicle Details</h2>

    <p>Update vehicle registration information.</p>

    <form class="edit-form"
          action="${pageContext.request.contextPath}/admin/vehicle/update"
          method="post">

        <input type="hidden"
               name="vehicleId"
               value="${vehicle.vehicleId}">

        <div class="form-group">
            <label>Vehicle Number</label>

            <input type="text"
                   name="vehicleNumber"
                   value="${vehicle.vehicleNumber}"
                   required>
        </div>

        <div class="form-group">
            <label>Vehicle Type</label>

            <select name="vehicleType" required>

                <option value="Car"
                    ${vehicle.vehicleType == 'Car' ? 'selected' : ''}>
                    Car
                </option>

                <option value="Bike"
                    ${vehicle.vehicleType == 'Bike' ? 'selected' : ''}>
                    Bike
                </option>

                <option value="Other"
                    ${vehicle.vehicleType == 'Other' ? 'selected' : ''}>
                    Other
                </option>

            </select>
        </div>

        <div class="form-group full-width">
            <label>Select Customer</label>

            <select name="customerId" required>

                <option value="">Select Customer</option>

                <c:forEach items="${customerList}" var="customer">

                    <option value="${customer.customerId}"
                        ${vehicle.customer.customerId == customer.customerId ? 'selected' : ''}>

                        ${customer.firstName}
                        ${customer.lastName}
                        - ${customer.phone1}

                    </option>

                </c:forEach>

            </select>
        </div>

        <div class="form-group full-width">

            <button type="submit">Update Vehicle</button>

        </div>

    </form>

    <a class="back-link"
       href="${pageContext.request.contextPath}/adminDashboard?section=vehicles">

       &#8592; Back to Vehicles

    </a>

</div>

</body>
</html>

</html>