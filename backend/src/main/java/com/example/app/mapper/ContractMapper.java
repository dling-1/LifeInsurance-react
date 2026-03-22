package com.example.app.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.app.domain.Contract;
import com.example.app.domain.ContractSearch;

@Mapper
public interface ContractMapper {
	
	 /** 全件取得 */
    List<Contract> findAll();
	
	/** 契約登録 */
    int insert(Contract contract);

    /** 申込IDから契約取得 */
    Contract findByContractId(Integer contractId);

    List<Contract> search(ContractSearch condition);
    
    /** 申込ID契約中チャック */
    boolean existsActiveContractByApplicationId(Integer applicationId);

    /*削除 */
    int deleteById(Integer contractId);
}
