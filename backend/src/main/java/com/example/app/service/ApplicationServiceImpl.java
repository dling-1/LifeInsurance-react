package com.example.app.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.app.domain.Application;
import com.example.app.domain.ApplicationDetail;
import com.example.app.mapper.ApplicationDetailMapper;
import com.example.app.mapper.ApplicationMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor

public class ApplicationServiceImpl implements ApplicationService {

	private final ApplicationMapper applicationMapper;
	private final ApplicationDetailMapper applicationDetailMapper;

	//新規申込登録（申込＋申込詳細）
	@Override
	public void create(Application application) {
		//		// 業務ルール：新規申込は必ず NEW
		//        application.setApplicationStatus("NEW");
		//
		//        // 登録日時を設定
		//        application.setCreatedAt(LocalDateTime.now());

		//①申込（親）登録
		applicationMapper.insert(application);

		//② 申込詳細（子）登録 * dteail_id を 1 から連番
		List<ApplicationDetail> detailList = application.getDetailList();

		if (detailList != null && !detailList.isEmpty()) {

			int seq = 1; // ★ detail_id を 1 から

			for (ApplicationDetail detail : application.getDetailList()) {

				detail.setDetailId(seq++); // 連番
				detail.setApplication(application); // FKセット

				applicationDetailMapper.insert(detail);
			}
		}
	}

	@Override
	public List<Application> findAll() {
		return applicationMapper.findAll();

	}

	@Override
	public Application findById(Integer applicationId) {
		// ① 申込＋顧客
		Application application = applicationMapper.findById(applicationId);

		if (application == null) {
			return null;
		}

		// ② 明細＋商品
		List<ApplicationDetail> applicationDetailList = applicationDetailMapper.findByApplicationId(applicationId);
		application.setDetailList(applicationDetailList);

		// ③ ★ 合計保険料を計算
		int totalPremium = 0;
		if (applicationDetailList != null) {
			for (ApplicationDetail detail : applicationDetailList) {
				if (detail.getProduct() != null
						&& detail.getProduct().getPremiumAmount() != null) {
					totalPremium += detail.getProduct().getPremiumAmount();
				}
			}
		}

		// ④ Application にセット
		application.setTotalPremium(totalPremium);

		return application;

	}

	// 検索
	
	@Override
	public List<Application> search(Application application){
		return applicationMapper.search(application);
	}

	 // 更新 
	@Override
	public void update(Application application) {
	 applicationMapper.updateApplication(application);
		
	}

     //削除
	@Override
	public void deleteById(Integer applicationId ) {
		applicationDetailMapper.delete(applicationId);
		applicationMapper.delete(applicationId);
	}

}
