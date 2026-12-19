
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Customer Details | AutoCare</title>

    <!-- External CSS -->
    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

    <div class="employee-customer-page">

        <!-- Page Header -->
        <div class="customer-page-header">

            <div>
                <h2>👥 My Customer Details</h2>

                <p>
                    View customer information related to your assigned service jobs.
                </p>
            </div>

        </div>

        <!-- Customer Information -->
        <div class="customer-content-card">

            <h3>Customer Information</h3>

            <c:choose>

                <c:when test="${not empty serviceJobCards}">

                    <div class="customer-table-wrapper">

                        <table class="customer-details-table">

                            <thead>
                                <tr>
                                    <th>Customer ID</th>
                                    <th>Customer Name</th>
                                    <th>Phone Number</th>
                                    <th>Email</th>
                                    <th>Gender</th>
                                    <th>Vehicle Number</th>
                                </tr>
                            </thead>

                            <tbody>

                                <c:forEach var="job" items="${serviceJobCards}">

                                    <tr>

                                        <td>
                                            ${job.vehicle.customer.customerId}
                                        </td>

                                        <td class="customer-name">
                                            ${job.vehicle.customer.firstName}
                                            ${job.vehicle.customer.middleName}
                                            ${job.vehicle.customer.lastName}
                                        </td>

                                        <td>
                                            ${job.vehicle.customer.phone1}
                                        </td>

                                        <td>
                                            ${job.vehicle.customer.emailId}
                                        </td>

                                        <td>
                                            ${job.vehicle.customer.gender}
                                        </td>

                                        <td>
                                            <span class="customer-vehicle-number">
                                                ${job.vehicle.vehicleNumber}
                                            </span>
                                        </td>

                                    </tr>

                                </c:forEach>

                            </tbody>

                        </table>

                    </div>

                </c:when>

                <c:otherwise>

                    <div class="customer-empty">
                        No customer details available for your assigned service jobs yet.
                    </div>

                </c:otherwise>

            </c:choose>

        </div>

    </div>

</body>
</html>
