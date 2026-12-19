
<%@ page language="java" contentType="text/html; charset=UTF-8"
	pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core"%>

<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Employee Vehicle Details</title>

<!-- CSS File -->
<link rel="stylesheet"
	href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>


	<div id="employeeVehiclePage">

		<div class="vehicle-page-header">
			<h2>🚗 My Assigned Vehicle Details</h2>
			<p>View vehicle information related to your assigned service
				jobs.</p>
		</div>

		<div class="vehicle-content-card">

			<h3>Vehicle Information</h3>

			<c:choose>
				<c:when test="${not empty serviceJobCards}">

					<div class="vehicle-table-wrapper">

						<table class="vehicle-details-table">
							<thead>
								<tr>
									<th>Vehicle ID</th>
									<th>Vehicle Number</th>
									<th>Vehicle Type</th>
									<th>Customer Name</th>
								</tr>
							</thead>

							<tbody>
								<c:forEach var="job" items="${serviceJobCards}">
									<tr>
										<td class="vehicle-id">${job.vehicle.vehicleId}</td>
										<td><span class="vehicle-number">
												${job.vehicle.vehicleNumber} </span></td>
										<td><span class="vehicle-type">
												${job.vehicle.vehicleType} </span></td>
										<td class="customer-name">
											${job.vehicle.customer.firstName}
											${job.vehicle.customer.lastName}</td>
									</tr>
								</c:forEach>
							</tbody>
						</table>

					</div>

				</c:when>

				<c:otherwise>
					<div class="vehicle-empty">No vehicle details available for
						your assigned jobs yet.</div>
				</c:otherwise>
			</c:choose>

		</div>
	</div>


</body>
</html>
