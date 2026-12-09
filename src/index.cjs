'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestTaxInvoiceClients: { path: "/rest/req_etax_client_list", method: "POST" },
	getTaxInvoiceClients: { path: "/rest/get_etax_client_list", method: "POST" },
	requestTaxInvoiceItems: { path: "/rest/req_etax_item_list", method: "POST" },
	getTaxInvoiceItems: { path: "/rest/get_etax_item_list", method: "POST" },
};

/** 전자세금계산서 거래처 목록 조회 요청 */
function requestTaxInvoiceClients(input, options) {
	return request(OPS.requestTaxInvoiceClients, input, options);
}

/** 전자세금계산서 거래처 목록 조회 결과 조회 */
function getTaxInvoiceClients(input, options) {
	return request(OPS.getTaxInvoiceClients, input, options);
}

/** 전자세금계산서 내품목 목록 조회 요청 */
function requestTaxInvoiceItems(input, options) {
	return request(OPS.requestTaxInvoiceItems, input, options);
}

/** 전자세금계산서 내품목 목록 조회 결과 조회 */
function getTaxInvoiceItems(input, options) {
	return request(OPS.getTaxInvoiceItems, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxInvoiceClients(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxInvoiceClients({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForTaxInvoiceItems(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getTaxInvoiceItems({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestTaxInvoiceClients: bind(requestTaxInvoiceClients),
		getTaxInvoiceClients: bind(getTaxInvoiceClients),
		requestTaxInvoiceItems: bind(requestTaxInvoiceItems),
		getTaxInvoiceItems: bind(getTaxInvoiceItems),
		waitForTaxInvoiceClients: function (id, options) { return waitForTaxInvoiceClients(id, Object.assign({}, base, options)); },
		waitForTaxInvoiceItems: function (id, options) { return waitForTaxInvoiceItems(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestTaxInvoiceClients;
module.exports.default = requestTaxInvoiceClients;
Object.assign(module.exports, { requestTaxInvoiceClients, getTaxInvoiceClients, requestTaxInvoiceItems, getTaxInvoiceItems, waitForTaxInvoiceClients, waitForTaxInvoiceItems, createClient, ApickError });
