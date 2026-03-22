package com.example.app.service;

import java.util.List;

import com.example.app.domain.Contract;
import com.example.app.domain.ContractSearch;

public interface ContractService {
     //全件取得
	 List<Contract> findAll();
	//契約作成
    int create(Integer applicationId ,String staffId,Contract contract);

    // 契約詳細取得 
    Contract findByContractId(Integer contractId);
    
    //検索
    List<Contract> search(ContractSearch condition);

    //削除
    int deleteById(Integer contractId);
}