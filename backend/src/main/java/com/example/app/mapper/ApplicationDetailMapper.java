package com.example.app.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.app.domain.ApplicationDetail;

@Mapper
public interface ApplicationDetailMapper {

	 /**
     * 申込詳細登録
     */
    void insert(ApplicationDetail detail);
    
  //削除 
  	void delete(Integer detailId);
  	/** 商品が申込で使用されているか確認 */
    int countUsedInApplication(Integer productId);
	
    List<ApplicationDetail> findByApplicationId(@Param("applicationId") Integer applicationId);
}
