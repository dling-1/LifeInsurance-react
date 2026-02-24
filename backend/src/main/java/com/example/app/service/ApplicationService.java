package com.example.app.service;

import java.util.List;

import com.example.app.domain.Application;

public interface ApplicationService {

	// 新規申込登録
	void create(Application application);

	//申込一覧取得 
	List<Application> findAll();

	// 申込IDで取得（詳細）
	Application findById(Integer applicationId);

	//検索
	List<Application> search(Application application);

	// 更新 
	void update(Application application);

	//削除 
	void deleteById(Integer applicationId);

}
