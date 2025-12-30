
// 
// $safeitemname$.xaml.h
// $safeitemname$ 类的声明
//

#pragma once


#include "$wizarditemsubpath$$safeitemname$.g.h"

namespace $rootnamespace$
{
	/// <summary>
	/// 此页显示该应用程序拥有的文件，以便用户可以授权其他应用程序
	/// 访问这些文件。
	/// </summary>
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

		void Activate(Windows::ApplicationModel::Activation::FileOpenPickerActivatedEventArgs^ e);

	private:
		Windows::Storage::Pickers::Provider::FileOpenPickerUI^ _fileOpenPickerUI;
		void FileGridView_SelectionChanged(Platform::Object^ sender, Windows::UI::Xaml::Controls::SelectionChangedEventArgs^ e);
		void GoUpButton_Click(Platform::Object^ sender, Windows::UI::Xaml::RoutedEventArgs^ e);
		void FilePickerUI_FileRemoved(Windows::Storage::Pickers::Provider::FileOpenPickerUI^ sender, Windows::Storage::Pickers::Provider::FileRemovedEventArgs^ e);
		void Window_SizeChanged(Platform::Object^ sender, Windows::UI::Core::WindowSizeChangedEventArgs^ e);
		void InvalidateVisualState();
		Platform::String^ DetermineVisualState();

		static Windows::UI::Xaml::DependencyProperty^ _defaultViewModelProperty;
	};
}
