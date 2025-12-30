Imports Microsoft.VisualStudio.TestTools.UITesting
Imports Microsoft.VisualStudio.TestTools.UnitTesting
Imports Microsoft.VisualStudio.TestTools.UITest.Input
Imports Microsoft.VisualStudio.TestTools.UITest.Extension
Imports Microsoft.VisualStudio.TestTools.UITesting.Keyboard
Imports Microsoft.VisualStudio.TestTools.UITesting.HtmlControls
Imports Microsoft.VisualStudio.TestTools.UITesting.DirectUIControls
Imports Microsoft.VisualStudio.TestTools.UITesting.WindowsRuntimeControls

<CodedUITest(CodedUITestType.WindowsStore)>
Public Class $safeitemname$

        <TestMethod()>
        Public Sub CodedUITestMethod1()
            '            
            ' 若要为此测试生成代码，请从快捷菜单中选择“为编码的 UI 测试生成代码”，然后选择菜单项之一。
            '
        End Sub

#Region "其他测试特性"
        '
        ' 编写测试时，可使用以下其他特性:
        '
        '' 运行每项测试之前使用 TestInitialize 运行代码
        '<TestInitialize()> Public Sub MyTestInitialize()
        '    '
        '    ' 若要为此测试生成代码，请从快捷菜单中选择“为编码的 UI 测试生成代码”，然后选择菜单项之一。
        '    '
        'End Sub

        '' 运行每项测试之后使用 TestCleanup 运行代码
        '<TestCleanup()> Public Sub MyTestCleanup()
        '    '
        '    ' 若要为此测试生成代码，请从快捷菜单中选择“为编码的 UI 测试生成代码”，然后选择菜单项之一。
        '    '
        'End Sub

#End Region

        '''<summary>
        '''获取或设置提供以下内容的测试上下文
        '''有关当前测试运行的信息及其功能。
        '''</summary>
        Public Property TestContext() As TestContext
            Get
                Return testContextInstance
            End Get
            Set(ByVal value As TestContext)
                testContextInstance = Value
            End Set
        End Property

        Private testContextInstance As TestContext
    End Class
