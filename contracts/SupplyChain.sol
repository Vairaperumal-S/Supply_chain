// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.6.0;

contract SupplyChain {

    /* ========== OWNER ========== */
    address public Owner;

    constructor() public {
        Owner = msg.sender;
    }

    modifier onlyByOwner() {
        require(msg.sender == Owner, "Only owner allowed");
        _;
    }

    /* ========== STAGES ========== */
    enum STAGE {
        Init,
        RawMaterialSupply,
        Manufacture,
        Distribution,
        Retail,
        Sold
    }

    /* ========== COUNTERS ========== */
    uint256 public medicineCtr = 0;
    uint256 public rmsCtr = 0;
    uint256 public manCtr = 0;
    uint256 public disCtr = 0;
    uint256 public retCtr = 0;

    /* ========== MEDICINE ========== */
    struct medicine {
        uint256 id;
        string name;
        string description;
        uint256 RMSid;
        uint256 MANid;
        uint256 DISid;
        uint256 RETid;
        STAGE stage;
    }

    mapping(uint256 => medicine) public MedicineStock;




    // Step 1: Supply Raw Materials (RMS)
function RMSsupply(uint256 _medicineID) public {
    require(_medicineID > 0 && _medicineID <= medicineCtr, "Invalid ID");

    uint256 _id = findRMS(msg.sender);
    require(_id > 0, "Caller is not registered RMS");

    require(
        MedicineStock[_medicineID].stage == STAGE.Init,
        "Invalid stage"
    );

    MedicineStock[_medicineID].RMSid = _id;
    MedicineStock[_medicineID].stage = STAGE.RawMaterialSupply;
}

function findRMS(address _address) private view returns (uint256) {
    for (uint256 i = 1; i <= rmsCtr; i++) {
        if (RMS[i].addr == _address) return RMS[i].id;
    }
    return 0;
}





// Step 2: Manufacture Medicine
function Manufacturing(uint256 _medicineID) public {
    require(_medicineID > 0 && _medicineID <= medicineCtr, "Invalid ID");

    uint256 _id = findMAN(msg.sender);
    require(_id > 0, "Caller is not registered Manufacturer");

    require(
        MedicineStock[_medicineID].stage == STAGE.RawMaterialSupply,
        "Invalid stage"
    );

    MedicineStock[_medicineID].MANid = _id;
    MedicineStock[_medicineID].stage = STAGE.Manufacture;
}

function findMAN(address _address) private view returns (uint256) {
    for (uint256 i = 1; i <= manCtr; i++) {
        if (MAN[i].addr == _address) return MAN[i].id;
    }
    return 0;
}


// Step 3: Distribute Medicine
function Distribute(uint256 _medicineID) public {
    require(_medicineID > 0 && _medicineID <= medicineCtr, "Invalid ID");

    uint256 _id = findDIS(msg.sender);
    require(_id > 0, "Caller is not registered Distributor");

    require(
        MedicineStock[_medicineID].stage == STAGE.Manufacture,
        "Invalid stage"
    );

    MedicineStock[_medicineID].DISid = _id;
    MedicineStock[_medicineID].stage = STAGE.Distribution;
}

function findDIS(address _address) private view returns (uint256) {
    for (uint256 i = 1; i <= disCtr; i++) {
        if (DIS[i].addr == _address) return DIS[i].id;
    }
    return 0;
}

// Step 4: Retail Medicine
function Retail(uint256 _medicineID) public {
    require(_medicineID > 0 && _medicineID <= medicineCtr, "Invalid ID");

    uint256 _id = findRET(msg.sender);
    require(_id > 0, "Caller is not registered Retailer");

    require(
        MedicineStock[_medicineID].stage == STAGE.Distribution,
        "Invalid stage"
    );

    MedicineStock[_medicineID].RETid = _id;
    MedicineStock[_medicineID].stage = STAGE.Retail;
}

function findRET(address _address) private view returns (uint256) {
    for (uint256 i = 1; i <= retCtr; i++) {
        if (RET[i].addr == _address) return RET[i].id;
    }
    return 0;
}
function sold(uint256 _medicineID) public {
    require(_medicineID > 0 && _medicineID <= medicineCtr, "Invalid medicine ID");

    uint256 _id = findRET(msg.sender);
    require(_id > 0, "Caller is not retailer");
    require(_id == MedicineStock[_medicineID].RETid, "Not correct retailer");
    require(
        MedicineStock[_medicineID].stage == STAGE.Retail,
        "Medicine not in Retail stage"
    );

    MedicineStock[_medicineID].stage = STAGE.Sold;
}




    /* ========== CUSTOMER ORDER ========== */
    function orderProduct(
        string memory _name,
        string memory _description
    ) public {
        medicineCtr++;

        MedicineStock[medicineCtr] = medicine(
            medicineCtr,
            _name,
            _description,
            0,
            0,
            0,
            0,
            STAGE.Init
        );
    }

    function showStage(uint256 _medicineID)
    public
    view
    returns (string memory)
{
    STAGE s = MedicineStock[_medicineID].stage;

    if (s == STAGE.Init) return "Goods Ordered";
    if (s == STAGE.RawMaterialSupply) return "Raw Material Supply";
    if (s == STAGE.Manufacture) return "Manufacturing";
    if (s == STAGE.Distribution) return "Distribution";
    if (s == STAGE.Retail) return "Retail";
    if (s == STAGE.Sold) return "Sold";

    return "Unknown";
}


    /* ========== ROLE REGISTRATION ========== */
    struct rawMaterialSupplier {
        address addr;
        uint256 id;
        string name;
        string place;
    }

    struct manufacturer {
        address addr;
        uint256 id;
        string name;
        string place;
    }

    struct distributor {
        address addr;
        uint256 id;
        string name;
        string place;
    }

    struct retailer {
        address addr;
        uint256 id;
        string name;
        string place;
    }

    mapping(uint256 => rawMaterialSupplier) public RMS;
    mapping(uint256 => manufacturer) public MAN;
    mapping(uint256 => distributor) public DIS;
    mapping(uint256 => retailer) public RET;

    function addRMS(address _addr, string memory _name, string memory _place)
        public
        onlyByOwner
    {
        rmsCtr++;
        RMS[rmsCtr] = rawMaterialSupplier(_addr, rmsCtr, _name, _place);
    }

    function addManufacturer(address _addr, string memory _name, string memory _place)
        public
        onlyByOwner
    {
        manCtr++;
        MAN[manCtr] = manufacturer(_addr, manCtr, _name, _place);
    }

    function addDistributor(address _addr, string memory _name, string memory _place)
        public
        onlyByOwner
    {
        disCtr++;
        DIS[disCtr] = distributor(_addr, disCtr, _name, _place);
    }

    function addRetailer(address _addr, string memory _name, string memory _place)
        public
        onlyByOwner
    {
        retCtr++;
        RET[retCtr] = retailer(_addr, retCtr, _name, _place);
    }
}
