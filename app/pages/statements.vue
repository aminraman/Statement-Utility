<template>
  <div class="p-6 space-y-8">

    <!-- Step 1: Validation -->
    <UiCard v-if="!accountValidated" class="p-6">
      <h2 class="text-lg font-medium text-gray-700 mb-4">Account Validation</h2>
      <div class="flex items-center space-x-4">
        <input
          v-model="accountNumber"
          type="text"
          placeholder="Enter Account Number"
          class="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
          @keyup.enter="validateAccount"
        >
        <UiButton
          :disabled="loadingValidate"
          class="min-w-[120px]"
          variant="primary"
          @click="validateAccount"
        >
          <span v-if="!loadingValidate">Validate</span>
          <span v-else class="animate-pulse">Validating...</span>
        </UiButton>
      </div>

      <!-- Loading screen -->
      <div v-if="loadingValidate" class="mt-6">
        <UiCard class="animate-pulse p-4 bg-gray-50 border">
          <p>Validating account number... please wait.</p>
        </UiCard>
      </div>
    </UiCard>

    <!-- Step 2: Validation Result -->
    <UiCard v-if="accountValidated" class="p-6 space-y-4">
      <h2 class="text-lg font-medium text-gray-700">Validation Successful</h2>
      <UiCard class="p-4 bg-green-50 border border-green-200">
        <p><strong>Account Number:</strong> {{ accountNumber }}</p>
        <p><strong>Account Name:</strong> {{ mockAccount.name }}</p>
        <p><strong>Type:</strong> {{ mockAccount.type }}</p>
        <p><strong>Status:</strong> {{ mockAccount.status }}</p>
      </UiCard>

      <!-- Search form -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div>
          <label class="block text-sm text-gray-600 mb-1">From Date</label>
          <input v-model="fromDate" type="date" class="w-full border rounded-lg px-3 py-2" >
        </div>
        <div>
          <label class="block text-sm text-gray-600 mb-1">To Date</label>
          <input v-model="toDate" type="date" class="w-full border rounded-lg px-3 py-2" >
        </div>
      </div>

      <UiButton
        :disabled="loadingStatements"
        class="mt-4 min-w-[120px]"
        variant="primary"
        @click="searchStatements"
      >
        <span v-if="!loadingStatements">Search</span>
        <span v-else class="animate-pulse">Searching...</span>
      </UiButton>
    </UiCard>

    <!-- Step 3: Statement Results -->
    <UiCard v-if="statements.length > 0" class="p-6">
      <h2 class="text-lg font-medium text-gray-700 mb-4">Statement Results</h2>
      <div class="overflow-x-auto max-h-[400px]">
        <table class="w-full border-collapse text-sm">
          <thead class="bg-gray-100 text-gray-700 sticky top-0 shadow-sm text-xs uppercase tracking-wide">
            <tr>
              <th class="px-4 py-3 text-left">Date</th>
              <th class="px-4 py-3 text-left">Description</th>
              <th class="px-4 py-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr
              v-for="(stmt, idx) in statements"
              :key="idx"
              class="odd:bg-white even:bg-gray-50 hover:bg-primary/5 transition"
            >
              <td class="px-4 py-2 font-medium text-gray-800">{{ stmt.date }}</td>
              <td class="px-4 py-2 text-gray-600">{{ stmt.description }}</td>
              <td
                class="px-4 py-2 text-right font-semibold"
                :class="stmt.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'"
              >
                {{ stmt.amount }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Actions -->
      <div class="mt-6 border-t pt-4 space-y-4">
        <h3 class="text-md font-medium text-gray-700">Available Actions</h3>
        <div class="flex flex-wrap gap-4">
          <UiButton variant="primary" class="min-w-[120px]">Display PDF</UiButton>
          <UiButton variant="primary" class="min-w-[120px]">Export Excel</UiButton>
          <div class="space-y-2">
            <label class="block text-sm font-medium text-gray-700">Stamped PDF:</label>
            <div class="flex gap-4">
              <UiButton variant="primary" class="min-w-[120px]">First & Last Pages</UiButton>
              <UiButton variant="primary" class="min-w-[120px]">All Pages</UiButton>
            </div>
          </div>
        </div>
      </div>
    </UiCard>
  </div>
</template>

<script setup>
import { ref } from "vue";

const accountNumber = ref("");
const accountValidated = ref(false);
const loadingValidate = ref(false);

const fromDate = ref("");
const toDate = ref("");
const loadingStatements = ref(false);

const statements = ref([]);

const mockAccounts = {
  "1234567890": { name: "Junior Sefah", type: "Savings", status: "Active" },
  "9876543210": { name: "Ama Boateng", type: "Current", status: "Active" },
};

const mockStatements = [
  { date: "2025-01-15", description: "Deposit", amount: "+500.00" },
  { date: "2025-01-20", description: "ATM Withdrawal", amount: "-200.00" },
  { date: "2025-01-25", description: "Transfer", amount: "-100.00" },
];

const mockAccount = ref({});

const validateAccount = () => {
  if (!accountNumber.value) return;
  loadingValidate.value = true;

  setTimeout(() => {
    if (mockAccounts[accountNumber.value]) {
      mockAccount.value = mockAccounts[accountNumber.value];
      accountValidated.value = true;
    } else {
      alert("Account not found. Try 1234567890 or 9876543210.");
    }
    loadingValidate.value = false;
  }, 1200);
};

const searchStatements = () => {
  loadingStatements.value = true;
  setTimeout(() => {
    statements.value = mockStatements;
    loadingStatements.value = false;
  }, 1500);
};
</script>
