//
// $safeitemname$.xaml.h
// $safeitemname$ 类的声明。
//

#pragma once

#include "Common\BooleanToVisibilityConverter.h" // 生成的页眉所必需的
#include "Common\SuspensionManager.h" //对激活是必需的
#include "Common\NavigationHelper.h"
#include "$safeitemname$.g.h"

namespace $rootnamespace$
{
	/// <summary>
	/// 此页显示全局搜索定向到此应用程序时的搜索结果。
	/// </summary>
	[Windows::Foundation::Metadata::WebHostHidden]
	public ref class $safeitemname$ sealed
	{
	public:
		$safeitemname$();

		/// <summary>
		/// 可将其更改为强类型视图模型。
		/// </summary>
		property Windows::Foundation::Collections::IObservableMap<Platform::String^, Platform::Object^>^ DefaultViewModel
		{
			Windows::Foundation::Collections::IObservableMap<Platform::String^, Platform::Object^>^  get();
		}

		/// <summary>
		/// NavigationHelper 在每页上用于协助导航和
		/// 进程生命期管理
		/// </summary>
		property Common::NavigationHelper^ NavigationHelper
		{
			Common::NavigationHelper^ get();
		}

	protected:
		virtual void OnNavigatedTo(Windows::UI::Xaml::Navigation::NavigationEventArgs^ e) override;
		virtual void OnNavigatedFrom(Windows::UI::Xaml::Navigation::NavigationEventArgs^ e) override;

	private:
		void LoadState(Platform::Object^ sender, Common::LoadStateEventArgs^ e);
		void Filter_Checked(Object^ sender, Windows::UI::Xaml::RoutedEventArgs^ e);

		static Windows::UI::Xaml::DependencyProperty^ _defaultViewModelProperty;
		static Windows::UI::Xaml::DependencyProperty^ _navigationHelperProperty;
	};

	/// <summary>
	/// 描述可用于查看搜索结果的筛选器之一的视图模型。
	/// </summary>
	[Windows::UI::Xaml::Data::Bindable]
	public ref class $safeitemname$Filter sealed : Windows::UI::Xaml::Data::INotifyPropertyChanged
	{
	private:
		Platform::String^ _name;
		int _count;
		bool _active;

	public:
		$safeitemname$Filter(Platform::String^ name, int count, bool active);

		virtual event Windows::UI::Xaml::Data::PropertyChangedEventHandler^ PropertyChanged;

		property Platform::String^ Name
		{
			Platform::String^ get();
			void set(Platform::String^ value);
		};

		property int Count
		{
			int get();
			void set(int value);
		};

		property bool Active
		{
			bool get();
			void set(bool value);
		};

		property Platform::String^ Description
		{
			Platform::String^ get();
		};

	protected:
		virtual void OnPropertyChanged(Platform::String^ propertyName);
	};
}
