module MyModule::CharityTracker {
    use aptos_framework::signer;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::AptosCoin;
    use aptos_framework::timestamp;
    use std::vector;
    use std::string::String;

    /// Struct representing a single donation record
    struct DonationRecord has store, copy, drop {
        donor: address,
        amount: u64,
        timestamp: u64,
        message: String,
    }

    /// Struct representing a charity organization
    struct Charity has store, key {
        name: String,
        total_donations: u64,
        donation_history: vector<DonationRecord>,
        expenses: u64,
        available_funds: u64,
    }

    /// Function to register a new charity organization
    public fun register_charity(owner: &signer, name: String) {
        let charity = Charity {
            name,
            total_donations: 0,
            donation_history: vector::empty<DonationRecord>(),
            expenses: 0,
            available_funds: 0,
        };
        move_to(owner, charity);
    }

    /// Function for users to donate to a charity
    public fun donate_to_charity(
        donor: &signer, 
        charity_address: address, 
        amount: u64, 
        message: String
    ) acquires Charity {
        let charity = borrow_global_mut<Charity>(charity_address);
        
        // Transfer donation from donor to charity
        let donation = coin::withdraw<AptosCoin>(donor, amount);
        coin::deposit<AptosCoin>(charity_address, donation);
        
        // Create donation record
        let donation_record = DonationRecord {
            donor: signer::address_of(donor),
            amount,
            timestamp: timestamp::now_microseconds(),
            message,
        };
        
        // Update charity data
        vector::push_back(&mut charity.donation_history, donation_record);
        charity.total_donations = charity.total_donations + amount;
        charity.available_funds = charity.available_funds + amount;
    }
}