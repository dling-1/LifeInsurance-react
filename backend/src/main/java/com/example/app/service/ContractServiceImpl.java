package com.example.app.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.app.domain.Application;
import com.example.app.domain.Contract;
import com.example.app.domain.ContractSearch;
import com.example.app.mapper.ApplicationMapper;
import com.example.app.mapper.ContractMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ContractServiceImpl implements ContractService {

	private final ContractMapper contractMapper;
	private final ApplicationMapper applicationMapper;
	private final ApplicationService applicationService;

	@Override
	public int create(Integer applicationId, String staffId, Contract contracts) {
		// ① 申込取得
		Application application = applicationMapper.findById(applicationId);

		if (application == null) {
			throw new IllegalArgumentException("申込が存在しません");
		}

		// ★② すでに契約中かチェック
		 if (contractMapper.existsActiveContractByApplicationId(applicationId)) {
		        throw new IllegalStateException(
		            "この申込はすでに契約中のため、新たに契約できません"
		        );
		    }

		Contract contract = new Contract();
		contract.setApplicationId(applicationId);
		contract.setContractStartDate(contracts.getContractStartDate());
		contract.setContractEndDate(contracts.getContractEndDate());
		contract.setContractStatus(contracts.getContractStatus());
		contract.setContractStatus("契約中"); // ★ 明示的に設定
		contract.setCreatedBy(staffId);
		return contractMapper.insert(contract);

	}

	//契約詳細画面
	@Override
	public Contract findByContractId(Integer contractId) {
		// ① 契約＋申込＋顧客
		Contract contract = contractMapper.findByContractId(contractId);
		if (contract == null) {
			return null;
		}

		// ② 申込ID取得
		Integer applicationId = contract.getApplicationId();

		// ③  申込＋明細＋合計金額取得
		Application application = applicationService.findById(applicationId);

		// ④ 契約にセット
		contract.setApplication(application);

		return contract;
	}

	//検索
	@Override
	public List<Contract> search(ContractSearch condition) {

		return contractMapper.search(condition);
	}

	//全件取得
	@Override
	public List<Contract> findAll() {

		return contractMapper.findAll();
	}


//削除
	@Override
      public int deleteById(Integer contractId) {
		 
	    return contractMapper.deleteById(contractId);
		

	}



}
