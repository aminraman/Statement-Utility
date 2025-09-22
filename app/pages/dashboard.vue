<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <template #title>Daily Statement Count</template>
        <template #content>250</template>
      </Card>
      <Card>
        <template #title>Pending Validations</template>
        <template #content>5</template>
      </Card>
      <Card>
        <template #title>Users Active</template>
        <template #content>18</template>
      </Card>
      <Card>
        <template #title>Branches Registered</template>
        <template #content>8</template>
      </Card>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="bg-white p-4 rounded-lg shadow-md">
        <h3 class="text-lg font-semibold mb-2">Statements Processed Over Time</h3>
        <div class="h-48">
          <LineChart :data="lineChartData" :options="lineChartOptions" />
        </div>
      </div>
      <div class="bg-white p-4 rounded-lg shadow-md">
        <h3 class="text-lg font-semibold mb-2">Stamped PDFs</h3>
        <div class="h-48 flex items-center justify-center">
          <PieChart :data="pieChartData" :options="pieChartOptions" />
        </div>
      </div>
    </div>

    <!-- Recent Activities / Logs -->
    <div class="bg-white p-4 rounded-lg shadow-md">
      <h3 class="text-lg font-semibold mb-2">Recent Activities</h3>

    
      <div class="flex gap-2 mb-4">
        <button
          :class="[
            'px-3 py-1 rounded font-semibold transition-colors duration-200',
            selectedLog === 'activity'
              ? 'bg-primary text-white border-b-4 border-accent'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          ]"
          @click="selectLog('activity')"
        >
          Activity Log
        </button>
        <button
          :class="[
            'px-3 py-1 rounded font-semibold transition-colors duration-200',
            selectedLog === 'account'
              ? 'bg-primary text-white border-b-4 border-accent'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          ]"
          @click="selectLog('account')"
        >
          Account Log
        </button>
      </div>

  
      <div class="flex flex-wrap gap-2 mb-2">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search..."
          class="px-2 py-1 border rounded focus:outline-none focus:ring focus:ring-primary"
        >
        <select v-model="filterModule" class="px-2 py-1 border rounded">
          <option value="">All Modules</option>
          <option v-for="mod in uniqueModules" :key="mod">{{ mod }}</option>
        </select>
      </div>

  
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b bg-gray-50">
            <th
              v-for="col in columns"
              :key="col.key"
              class="py-2 px-2 cursor-pointer select-none"
              @click="sortTable(col.key)"
            >
              {{ col.label }}
              <span v-if="sortKey === col.key">
                <span v-if="sortAsc">▲</span>
                <span v-else>▼</span>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in paginatedLogs"
            :key="row.id"
            class="border-b hover:bg-gray-50"
          >
            <td class="py-2 px-2">{{ row.date }}</td>
            <td class="py-2 px-2">{{ row.module }}</td>
            <td class="py-2 px-2">{{ row.action }}</td>
            <td class="py-2 px-2">{{ row.user }}</td>
          </tr>
        </tbody>
      </table>

  
      <div class="flex justify-between mt-2 items-center">
        <div>
          Page {{ currentPage }} of {{ totalPages }}
        </div>
        <div class="flex gap-2">
          <button
            class="px-2 py-1 border rounded disabled:opacity-50"
            :disabled="currentPage === 1"
            @click="currentPage--"
          >
            Prev
          </button>
          <button
            class="px-2 py-1 border rounded disabled:opacity-50"
            :disabled="currentPage === totalPages"
            @click="currentPage++"
          >
            Next
          </button>
        </div>
      </div>
    </div>

  
    <div ref="sentinel" class="h-2"/>
  </div>
</template>

<script>
import LineChart from '~/components/ui/LineChart.vue';
import PieChart from '~/components/ui/PieChart.vue';
import Card from '~/components/ui/Card.vue';

export default {
  components: { LineChart, PieChart, Card },
  layout: 'default',
  data() {
    return {
      // Charts
      lineChartData: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Statements',
            data: [100, 200, 300, 400, 350, 400],
            borderColor: '#007BFF',
            backgroundColor: 'rgba(0, 123, 255, 0.1)',
            fill: true,
            tension: 0.4,
          },
        ],
      },
      lineChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { display: false } },
      },
      pieChartData: {
        labels: ['All pages', 'First and last pages'],
        datasets: [
          {
            data: [70, 30],
            backgroundColor: ['#10B981', '#3B82F6'],
            hoverOffset: 4,
          },
        ],
      },
      pieChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
      },

      // Logs
      selectedLog: 'activity',
      searchQuery: '',
      filterModule: '',
      currentPage: 1,
      perPage: 5,
      sortKey: 'date',
      sortAsc: true,
      activityLog: [
        { id: 1, date: '2025-02-12', action: 'Statement Search', module: 'Statements Module', user: 'Mr. Ali .Y' },
        { id: 2, date: '2025-02-07', action: 'Validation', module: 'Approvals/Compliance', user: 'Cynthia Ofori' },
        { id: 3, date: '2025-02-03', action: 'PDF Stamping', module: 'Document Services', user: 'Bob Rover' },
        { id: 4, date: '2025-01-28', action: 'User addition', module: 'User Management', user: 'Junior Sefah' },
      ],
      accountLog: [
        { id: 1, date: '2025-02-11', module: 'Authentication', action: 'Login Successful', user: 'Mr. Ali .Y' },
        { id: 2, date: '2025-02-08', module: 'Authentication', action: 'Logout Successful', user: 'Cynthia Ofori' },
      ],
    };
  },
  computed: {
    columns() {
      return [
        { label: 'Date', key: 'date' },
        { label: 'Module', key: 'module' },
        { label: 'Action', key: 'action' },
        { label: 'User', key: 'user' },
      ];
    },
    filteredLogs() {
      const logs = this.selectedLog === 'activity' ? this.activityLog : this.accountLog;
      return logs
        .filter(l =>
          (!this.searchQuery || Object.values(l).some(v => String(v).toLowerCase().includes(this.searchQuery.toLowerCase()))) &&
          (!this.filterModule || l.module === this.filterModule)
        )
        .sort((a, b) => {
          if (a[this.sortKey] < b[this.sortKey]) return this.sortAsc ? -1 : 1;
          if (a[this.sortKey] > b[this.sortKey]) return this.sortAsc ? 1 : -1;
          return 0;
        });
    },
    paginatedLogs() {
      const start = (this.currentPage - 1) * this.perPage;
      return this.filteredLogs.slice(start, start + this.perPage);
    },
    totalPages() {
      return Math.ceil(this.filteredLogs.length / this.perPage) || 1;
    },
    uniqueModules() {
      const logs = this.selectedLog === 'activity' ? this.activityLog : this.accountLog;
      return [...new Set(logs.map(l => l.module))];
    },
  },
  methods: {
    selectLog(log) {
      this.selectedLog = log;
      this.currentPage = 1;
      this.searchQuery = '';
      this.filterModule = '';
    },
    sortTable(key) {
      if (this.sortKey === key) this.sortAsc = !this.sortAsc;
      else {
        this.sortKey = key;
        this.sortAsc = true;
      }
    },
  },
};
</script>

<style scoped>
.bg-primary { background-color: #003B70; }
.border-accent { border-color: #00A859; }
</style>
