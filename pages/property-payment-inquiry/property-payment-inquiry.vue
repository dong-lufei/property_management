<template>
	<view class="property-page">
		<CustomNavbar title="物业缴费查询" :backButton="false" backgroundColor="transparent" statusBarBgColor="transparent" />
		<!-- 顶部背景图 -->
		<view class="banner-section">
			<image class="banner-bg" src="/static/home-banner-bg.png" mode="aspectFill"></image>
		</view>

		<!-- 查询卡片 -->
		<view class="query-card-wrapper">
			<view class="query-card">
				<!-- 标题 -->
				<view class="card-title">输入房号查询物业费用</view>

				<!-- 输入区域 -->
				<view class="input-section">
					<image class="input-icon" src="/static/NO..png" mode="aspectFit"></image>
					<view class="input-wrapper">
						<input class="room-input" v-model="roomNo" type="text" placeholder="输入房号快速查询费用"
							placeholder-class="input-placeholder" @focus="handleFocus" @blur="handleBlur"
							@input="handleInput" />
						<view v-if="roomNo" class="clear-btn" @click="handleClear">
							<text class="clear-icon">×</text>
						</view>
						<!-- 历史记录下拉 -->
						<view v-if="showDropdown && propertyStore.searchHistory.length" class="history-dropdown">
							<view v-for="(item, index) in propertyStore.searchHistory" :key="index" class="history-item"
								@click="handleSelectHistory(item.value)">
								<text class="history-value">{{ item.value }}</text>
								<text class="history-time">{{
									formatTime(item.timestamp)
								}}</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 查询按钮 -->
				<view class="query-btn" :class="{ 'is-loading': loading }" @click="handleQuery">
					<view v-if="loading" class="loading-spinner">
						<view class="spinner-circle"></view>
					</view>
					<text class="btn-text">查询费用</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { usePropertyStore } from "@/stores/property.js";
// import CustomNavbar from "@/components/CustomNavbar/CustomNavbar.vue";

const propertyStore = usePropertyStore();
const roomNo = ref("");
const loading = ref(false);
const showDropdown = ref(false);

/**
 * 处理输入框聚焦
 */
function handleFocus() {
	if (!roomNo.value && propertyStore.searchHistory.length) {
		showDropdown.value = true;
	}
}

/**
 * 处理输入框失焦
 */
function handleBlur() {
	showDropdown.value = false;
}

/**
 * 处理输入
 */
function handleInput() {
	if (!roomNo.value) {
		showDropdown.value = true;
	} else {
		showDropdown.value = false;
	}
}

/**
 * 处理清空
 */
function handleClear(e) {
	e.stopPropagation();
	roomNo.value = "";
	showDropdown.value = false;
}

/**
 * 处理选择历史记录
 */
function handleSelectHistory(value) {
	roomNo.value = value;
	showDropdown.value = false;
}

/**
 * 格式化时间
 */
function formatTime(timestamp) {
	const now = Date.now();
	const diff = now - timestamp;
	const minutes = Math.floor(diff / 60000);
	const hours = Math.floor(diff / 3600000);
	const days = Math.floor(diff / 86400000);

	if (minutes < 1) return "刚刚";
	if (minutes < 60) return `${minutes}分钟前`;
	if (hours < 24) return `${hours}小时前`;
	if (days < 7) return `${days}天前`;

	const date = new Date(timestamp);
	return `${date.getMonth() + 1}-${date.getDate()}`;
}

/**
 * 处理查询按钮点击
 */
function handleQuery() {
	// 防止重复点击
	if (loading.value) return;

	// 验证输入
	if (!roomNo.value.trim()) {
		uni.showToast({
			title: "请输入房号",
			icon: "none",
		});
		return;
	}

	// 保存搜索历史
	propertyStore.addSearchHistory(roomNo.value);

	loading.value = true;

	try {
		// 验证通过后，跳转到费用详情页，由详情页调用接口
		const targetRoom = roomNo.value.trim();
		uni.navigateTo({
			url: `/pages/property-payment-detail/property-payment-detail?roomNo=${encodeURIComponent(targetRoom)}`,
		});
	} catch (error) {
		console.error("导航失败:", error);
	} finally {
		loading.value = false;
		roomNo.value="";
	}
}


</script>

<style lang="scss" scoped>
.property-page {
	min-height: 100vh;
	background: linear-gradient(180deg, #E6F4FF 0%, #FFFFFF 50%, #F5F7FA 100%);
	position: relative;

	.banner-section {
		width: 100%;
		height: 430rpx;
		margin-top: 34rpx;
		.banner-bg {
			width: 100%;
			height: 100%;
		}
	}

	.query-card-wrapper {
		position: absolute;
		top: 558rpx;
		left: 30rpx;
		right: 30rpx;
		padding: 2rpx;
		border-radius: 16rpx;
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%);
		backdrop-filter: blur(20rpx);
		-webkit-backdrop-filter: blur(20rpx);
		box-shadow: 0rpx 8rpx 8rpx 0rpx #00000040;

		.query-card {
			background: rgba(255, 255, 255, 0.85);
			border-radius: 14rpx;
			padding: 30rpx 36rpx 50rpx;
			height: 420rpx;
			box-sizing: border-box;
			display: flex;
			flex-direction: column;

			.card-title {
				font-size: 36rpx;
				color: #063471;
				text-align: center;
				font-weight: 500;
			}

			.input-section {
				display: flex;
				align-items: center;
				margin-top: 62rpx;

				.input-icon {
					width: 44.12rpx;
					height: 44.2rpx;
					flex-shrink: 0;
				}

				.input-wrapper {
					flex: 1;
					margin-left: 26rpx;
					padding: 2rpx;
					border-radius: 16rpx;
					background: linear-gradient(151deg, #ddfaff 0%, #5599ff 49%, #ddfaff 100%);
					position: relative;

					.room-input {
						height: 66rpx;
						border-radius: 14rpx;
						background: #ffffff;
						padding-left: 34rpx;
						padding-right: 60rpx;
						font-size: 28rpx;
						color: #333333;
					}

					.input-placeholder {
						color: #999999;
						font-size: 28rpx;
					}

					.clear-btn {
						position: absolute;
						right: 16rpx;
						top: 50%;
						transform: translateY(-50%);
						width: 36rpx;
						height: 36rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						z-index: 10;

						.clear-icon {
							font-size: 32rpx;
							color: #999999;
							line-height: 1;
						}
					}

					.history-dropdown {
						position: absolute;
						top: 100%;
						left: 2rpx;
						right: 2rpx;
						// background: #ffffff;
						box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
						background: #F8FBFF;
						border: 2rpx solid #5599ff;
						border-top: none;
						border-radius: 0 0 14rpx 14rpx;
						z-index: 20;
						max-height: 360rpx;
						overflow-y: auto;

						.history-item {
							display: flex;
							justify-content: space-between;
							align-items: center;
							padding: 22rpx 30rpx;
							border-bottom: 2rpx solid #e0e0e0;

							&:last-child {
								border-bottom: none;
							}

							&:active {
								background: #f5f5f5;
							}

							.history-value {
								font-size: 28rpx;
								color: #333333;
							}

							.history-time {
								font-size: 24rpx;
								color: #999999;
							}
						}
					}
				}
			}

			.query-btn {
				margin-top: auto;
				height: 80rpx;
				border-radius: 96rpx;
				background: linear-gradient(90deg, #3b7fff 0%, #396ed0 100%);
				display: flex;
				align-items: center;
				justify-content: center;
				transition: opacity 0.3s ease;

				&:active {
					opacity: 0.9;
				}

				&.is-loading {
					pointer-events: none;
				}

				.btn-text {
					font-size: 32rpx;
					color: #ffffff;
					font-weight: 500;
				}

				.loading-spinner {
					margin-right: 16rpx;

					.spinner-circle {
						width: 32rpx;
						height: 32rpx;
						border: 4rpx solid rgba(255, 255, 255, 0.3);
						border-top-color: #ffffff;
						border-radius: 50%;
						animation: spin 0.8s linear infinite;
					}
				}

				@keyframes spin {
					to {
						transform: rotate(360deg);
					}
				}
			}

		}
	}

}
</style>
