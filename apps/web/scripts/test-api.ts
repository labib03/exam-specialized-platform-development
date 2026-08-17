import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  red: '\x1b[31m',
  dim: '\x1b[2m',
};

function logStep(step: number, title: string) {
  console.log(`\n${colors.cyan}${colors.bright}[STEP ${step}] ${title}${colors.reset}`);
}

function logSuccess(msg: string) {
  console.log(`  ${colors.green}✔ ${msg}${colors.reset}`);
}

function logError(msg: string, err?: any) {
  console.error(`  ${colors.red}✖ ${msg}${colors.reset}`, err || '');
}

async function runIntegrationTest() {
  const startTime = Date.now();
  console.log(`${colors.magenta}${colors.bright}======================================================${colors.reset}`);
  console.log(`${colors.magenta}${colors.bright}   NusantaraGuide API & Cross-Platform E2E Test Suite ${colors.reset}`);
  console.log(`${colors.magenta}${colors.bright}   Target Base URL: ${colors.yellow}${BASE_URL}${colors.reset}`);
  console.log(`${colors.magenta}${colors.bright}======================================================${colors.reset}`);

  let token: string | null = null;
  let testUser = {
    name: 'QA Automation Engineer',
    email: `qa_tester_${Date.now()}@nusantara-test.id`,
    password: 'SecurePassword123!',
  };
  let sampleDestinationId: string | null = null;

  try {
    // ----------------------------------------------------
    // STEP 1: Ping Database & Health Check
    // ----------------------------------------------------
    logStep(1, 'Ping Database & Fetch Public Destinations Feed');
    const pingRes = await fetch(`${BASE_URL}/api/v1/destinations?limit=5`);
    const pingData: ApiResponse = await pingRes.json();

    if (!pingRes.ok || !pingData.success) {
      throw new Error(`Failed to ping destinations API: ${pingData.message || pingRes.statusText}`);
    }

    const initialDestinations = pingData.data || [];
    if (initialDestinations.length === 0) {
      throw new Error('Database is reachable but has 0 destinations. Please run seed script.');
    }

    sampleDestinationId = initialDestinations[0]._id;
    logSuccess(`Database online! Loaded ${initialDestinations.length} sample destinations.`);
    logSuccess(`Sample target destination: "${initialDestinations[0].title}" (ID: ${sampleDestinationId})`);

    // ----------------------------------------------------
    // STEP 2: Register New User
    // ----------------------------------------------------
    logStep(2, `Register New User (${testUser.email})`);
    const regRes = await fetch(`${BASE_URL}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser),
    });

    const regData: ApiResponse = await regRes.json();
    if (!regRes.ok || !regData.success) {
      throw new Error(`Registration failed (${regRes.status}): ${regData.message || JSON.stringify(regData)}`);
    }

    logSuccess(`User registered successfully with ID: ${regData.data?.user?.id || 'OK'}`);

    // ----------------------------------------------------
    // STEP 3: User Login & JWT Token Retrieval
    // ----------------------------------------------------
    logStep(3, 'Authenticate & Login User to Obtain JWT Bearer Token');
    const loginRes = await fetch(`${BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testUser.email,
        password: testUser.password,
      }),
    });

    const loginData: ApiResponse = await loginRes.json();
    if (!loginRes.ok || !loginData.success || !loginData.data?.token) {
      throw new Error(`Login failed (${loginRes.status}): ${loginData.message || 'Token missing'}`);
    }

    token = loginData.data.token;
    logSuccess(`JWT Token obtained successfully: ${token?.substring(0, 24)}...`);
    logSuccess(`Logged in user name: ${loginData.data.user?.name}`);

    // ----------------------------------------------------
    // STEP 4: Fetch Personalized Recommendations Feed
    // ----------------------------------------------------
    logStep(4, 'Fetch Personalized Recommendations Feed with Auth Header');
    const recRes = await fetch(`${BASE_URL}/api/v1/destinations/recommendations?limit=6`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const recData: ApiResponse = await recRes.json();
    if (!recRes.ok || !recData.success) {
      throw new Error(`Recommendations request failed (${recRes.status}): ${recData.message}`);
    }

    const recList = recData.data || [];
    logSuccess(`Recommendations feed fetched successfully: ${recList.length} items returned.`);
    if (recList.length > 0) {
      logSuccess(`Top Recommendation: "${recList[0].title}" [${recList[0].category}]`);
    }

    // ----------------------------------------------------
    // STEP 5: Toggle Favorite (Add Favorite)
    // ----------------------------------------------------
    logStep(5, `Toggle Favorite: Add Destination (${sampleDestinationId})`);
    const toggleAddRes = await fetch(`${BASE_URL}/api/v1/favorites/toggle`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ destinationId: sampleDestinationId }),
    });

    const toggleAddData: ApiResponse = await toggleAddRes.json();
    if (!toggleAddRes.ok || !toggleAddData.success) {
      throw new Error(`Toggle favorite failed (${toggleAddRes.status}): ${toggleAddData.message}`);
    }

    if (!toggleAddData.data?.isFavorite) {
      throw new Error(`Expected isFavorite to be true, got: ${toggleAddData.data?.isFavorite}`);
    }

    logSuccess(`Successfully bookmarked destination! State: isFavorite = ${toggleAddData.data.isFavorite}`);

    // ----------------------------------------------------
    // STEP 6: Verify User Favorites List
    // ----------------------------------------------------
    logStep(6, 'Verify Bookmarked Destination Exists in User Favorites Endpoint');
    const favListRes = await fetch(`${BASE_URL}/api/v1/favorites`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const favListData: ApiResponse = await favListRes.json();
    if (!favListRes.ok || !favListData.success) {
      throw new Error(`Get favorites failed (${favListRes.status}): ${favListData.message}`);
    }

    const favItems = favListData.data || [];
    const isPresent = favItems.some((d: any) => d._id === sampleDestinationId || d.id === sampleDestinationId);

    if (!isPresent) {
      throw new Error(`Target destination ID (${sampleDestinationId}) not found in favorites response!`);
    }

    logSuccess(`Verification passed! Favorites list contains ${favItems.length} item(s).`);
    logSuccess(`Confirmed item in list: "${favItems.find((d: any) => d._id === sampleDestinationId)?.title}"`);

    // ----------------------------------------------------
    // STEP 7: Toggle Favorite Cleanup (Untoggle)
    // ----------------------------------------------------
    logStep(7, `Toggle Favorite: Remove / Untoggle Destination (${sampleDestinationId})`);
    const toggleRemoveRes = await fetch(`${BASE_URL}/api/v1/favorites/toggle`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ destinationId: sampleDestinationId }),
    });

    const toggleRemoveData: ApiResponse = await toggleRemoveRes.json();
    if (!toggleRemoveRes.ok || !toggleRemoveData.success) {
      throw new Error(`Toggle remove failed (${toggleRemoveRes.status}): ${toggleRemoveData.message}`);
    }

    logSuccess(`Untoggle complete! State: isFavorite = ${toggleRemoveData.data?.isFavorite}`);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\n${colors.green}${colors.bright}======================================================${colors.reset}`);
    console.log(`${colors.green}${colors.bright}   ✔ ALL 7 INTEGRATION TESTS PASSED SUCCESSFULLY!     ${colors.reset}`);
    console.log(`${colors.green}${colors.bright}   Duration: ${duration}s | Status: 100% HEALTHY        ${colors.reset}`);
    console.log(`${colors.green}${colors.bright}======================================================\n${colors.reset}`);
  } catch (error: any) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`\n${colors.red}${colors.bright}======================================================${colors.reset}`);
    console.log(`${colors.red}${colors.bright}   ✖ TEST SUITE ENCOUNTERED AN ERROR! (${duration}s)   ${colors.reset}`);
    console.log(`${colors.red}${colors.bright}======================================================${colors.reset}`);
    logError(error.message || 'Unknown error occurred', error.stack);
    process.exit(1);
  }
}

runIntegrationTest();
